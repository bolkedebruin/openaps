import { LitElement, html, css, nothing } from "lit";

interface LogEntry {
  service: string;
  time: string;
  level: string;
  message: string;
  raw: string;
  is_issue: boolean;
}

interface LogIssueSummary {
  key: string;
  service: string;
  severity: string;
  title: string;
  explanation: string;
  count: number;
  last_seen: string;
  sample: string;
}

interface SystemLogsResp {
  enabled: boolean;
  issues: LogIssueSummary[];
  entries: LogEntry[];
}

export class LogsView extends LitElement {
  static properties = {
    enabled: { state: true },
    issues: { state: true },
    entries: { state: true },
    serviceFilter: { state: true },
    onlyIssues: { state: true },
    autoRefresh: { state: true },
    loading: { state: true },
    error: { state: true },
  };

  declare enabled: boolean;
  declare issues: LogIssueSummary[];
  declare entries: LogEntry[];
  declare serviceFilter: string;
  declare onlyIssues: boolean;
  declare autoRefresh: boolean;
  declare loading: boolean;
  declare error: string;

  private timer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    super();
    this.enabled = false;
    this.issues = [];
    this.entries = [];
    this.serviceFilter = "all";
    this.onlyIssues = false;
    this.autoRefresh = false;
    this.loading = false;
    this.error = "";
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.timer) clearInterval(this.timer);
  }

  private toggleAutoRefresh(checked: boolean) {
    this.autoRefresh = checked;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (checked && this.enabled) {
      this.timer = setInterval(() => void this.load(true), 5000);
    }
  }

  private async toggleEnabled(nextState: boolean) {
    this.loading = true;
    this.error = "";
    try {
      const res = await fetch("/api/system-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: nextState }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as SystemLogsResp;
      this.enabled = data.enabled;
      this.issues = data.issues ?? [];
      this.entries = data.entries ?? [];
      if (!this.enabled && this.timer) {
        clearInterval(this.timer);
        this.timer = null;
        this.autoRefresh = false;
      }
    } catch (e) {
      this.error = (e as Error).message;
    } finally {
      this.loading = false;
    }
  }

  private async load(silent = false) {
    if (!silent) this.loading = true;
    this.error = "";
    try {
      const params = new URLSearchParams({
        service: this.serviceFilter,
        only_issues: this.onlyIssues ? "1" : "0",
      });
      const res = await fetch(`/api/system-logs?${params.toString()}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as SystemLogsResp;
      this.enabled = data.enabled;
      this.issues = data.issues ?? [];
      this.entries = data.entries ?? [];
    } catch (e) {
      this.error = (e as Error).message;
    } finally {
      this.loading = false;
    }
  }

  static styles = css`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 16px;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0; }
    .sub { font-size: 13px; color: var(--muted); margin: 8px 0 0; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
      cursor: pointer;
    }
    .btn.on { border-color: #22c55e; background: rgba(34, 197, 94, 0.16); color: #4ade80; font-weight: 600; }
    .btn.off { border-color: #ef4444; background: rgba(239, 68, 68, 0.14); color: #f87171; }
    select {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
    }
    label.chk { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--muted); cursor: pointer; }
    .issue-card {
      border: 1px solid rgba(245, 158, 11, 0.45);
      background: rgba(245, 158, 11, 0.08);
      border-radius: 8px;
      padding: 12px;
      margin-top: 10px;
    }
    .issue-card.error {
      border-color: rgba(239, 68, 68, 0.5);
      background: rgba(239, 68, 68, 0.1);
    }
    .issue-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
    .badge {
      font-size: 11px;
      font-family: var(--mono);
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(148, 163, 184, 0.18);
      color: var(--text);
    }
    .issue-expl { font-size: 12px; color: var(--muted); margin: 4px 0; }
    .issue-sample { font-family: var(--mono); font-size: 11px; color: var(--muted); opacity: 0.85; word-break: break-all; }
    .ok-box {
      padding: 12px;
      border-radius: 8px;
      border: 1px solid rgba(34, 197, 94, 0.35);
      background: rgba(34, 197, 94, 0.08);
      color: #4ade80;
      font-size: 13px;
      margin-top: 12px;
    }
    .log-box {
      background: #090d16;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px;
      max-height: 440px;
      overflow-y: auto;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.5;
    }
    .log-line {
      padding: 3px 6px;
      border-radius: 4px;
      word-break: break-word;
      border-bottom: 1px solid rgba(148, 163, 184, 0.08);
    }
    .log-line.warn { background: rgba(245, 158, 11, 0.12); color: #fcd34d; }
    .log-line.error { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
    .log-line.info { color: #cbd5e1; }
    .svc-tag { color: #38bdf8; margin-right: 6px; }
    .err { color: var(--err); font-size: 13px; margin-top: 10px; }
    .empty { color: var(--muted); font-size: 13px; padding: 20px 0; text-align: center; }
  `;

  render() {
    return html`
      <div class="panel">
        <div class="head">
          <div>
            <h2>Diagnostic &amp; Journaux système (Logs)</h2>
            <p class="sub">
              ${this.enabled
                ? "Collecte activée — analyse en direct des journaux de l'ECU-C."
                : "Collecte désactivée (aucune lecture disque ni charge CPU en arrière-plan)."}
            </p>
          </div>
          <div class="controls">
            ${this.enabled
              ? html`<button class="btn off" @click=${() => void this.toggleEnabled(false)}>Désactiver les logs</button>`
              : html`<button class="btn on" @click=${() => void this.toggleEnabled(true)}>Activer les logs</button>`}
          </div>
        </div>
        ${this.error ? html`<div class="err">⚠ ${this.error}</div>` : nothing}
      </div>

      ${!this.enabled
        ? nothing
        : html`
            <div class="panel">
              <h2>Diagnostic automatique des anomalies (${this.issues.length})</h2>
              ${this.issues.length === 0
                ? html`<div class="ok-box">✓ Aucune erreur ou alerte récente détectée dans les journaux des services OpenAPS.</div>`
                : this.issues.map(
                    (iss) => html`
                      <div class="issue-card ${iss.severity}">
                        <div class="issue-head">
                          <strong>${iss.severity === "error" ? "🔴" : "🟠"} ${iss.title}</strong>
                          <div>
                            <span class="badge">${iss.service}</span>
                            <span class="badge">${iss.count}×</span>
                            ${iss.last_seen ? html`<span class="badge">${iss.last_seen}</span>` : nothing}
                          </div>
                        </div>
                        <div class="issue-expl">${iss.explanation}</div>
                        <div class="issue-sample">${iss.sample}</div>
                      </div>
                    `,
                  )}
            </div>

            <div class="panel">
              <div class="head" style="margin-bottom:12px;">
                <h2>Flux des journaux (${this.entries.length} lignes)</h2>
                <div class="controls">
                  <select
                    aria-label="Service"
                    .value=${this.serviceFilter}
                    @change=${(e: Event) => {
                      this.serviceFilter = (e.target as HTMLSelectElement).value;
                      void this.load();
                    }}
                  >
                    <option value="all">Tous les services</option>
                    <option value="inv-driver">inv-driver</option>
                    <option value="ecu-zb">ecu-zb (ZigBee)</option>
                    <option value="ecu-sunspec">ecu-sunspec (Modbus)</option>
                    <option value="ecu-web">ecu-web (Interface)</option>
                    <option value="tls-proxy">tls-proxy</option>
                  </select>
                  <label class="chk">
                    <input
                      type="checkbox"
                      .checked=${this.onlyIssues}
                      @change=${(e: Event) => {
                        this.onlyIssues = (e.target as HTMLInputElement).checked;
                        void this.load();
                      }}
                    />
                    Problèmes uniquement
                  </label>
                  <label class="chk">
                    <input
                      type="checkbox"
                      .checked=${this.autoRefresh}
                      @change=${(e: Event) => this.toggleAutoRefresh((e.target as HTMLInputElement).checked)}
                    />
                    Auto (5 s)
                  </label>
                  <button class="btn" @click=${() => void this.load()}>Actualiser</button>
                </div>
              </div>

              ${this.entries.length === 0
                ? html`<div class="empty">Aucune ligne de log correspondant aux filtres.</div>`
                : html`<div class="log-box">
                    ${this.entries.map(
                      (l) => html`<div class="log-line ${l.level}">
                        <span class="svc-tag">[${l.service}]</span>${l.raw}
                      </div>`,
                    )}
                  </div>`}
            </div>
          `}
    `;
  }
}

customElements.define("logs-view", LogsView);
