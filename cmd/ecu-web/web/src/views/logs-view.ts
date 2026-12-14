import { LitElement, html, css } from "lit";

interface LogEntry {
  service: string;
  time: string;
  level: string;
  message: string;
  raw: string;
}

interface SystemLogsResp {
  services: string[];
  entries: LogEntry[];
}

export class LogsView extends LitElement {
  static properties = {
    services: { state: true },
    entries: { state: true },
    selectedService: { state: true },
    selectedLevel: { state: true },
    search: { state: true },
    loading: { state: true },
    error: { state: true },
  };

  declare services: string[];
  declare entries: LogEntry[];
  declare selectedService: string;
  declare selectedLevel: string;
  declare search: string;
  declare loading: boolean;
  declare error: string;

  constructor() {
    super();
    this.services = ["inv-driver", "ecu-zb", "ecu-sunspec", "ecu-web", "recoveryd", "tls-proxy"];
    this.entries = [];
    this.selectedService = "all";
    this.selectedLevel = "all";
    this.search = "";
    this.loading = false;
    this.error = "";
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  private async load() {
    this.loading = true;
    this.error = "";
    try {
      const params = new URLSearchParams();
      if (this.selectedService !== "all") params.set("service", this.selectedService);
      if (this.selectedLevel !== "all") params.set("level", this.selectedLevel);
      const q = params.toString();
      const res = await fetch(q ? `/api/system-logs?${q}` : "/api/system-logs", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as SystemLogsResp;
      if (Array.isArray(data.services) && data.services.length > 0) {
        this.services = data.services;
      }
      this.entries = data.entries ?? [];
    } catch (err) {
      this.error = (err as Error).message || "Failed to load logs";
    } finally {
      this.loading = false;
    }
  }

  private filteredEntries(): LogEntry[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.entries;
    return this.entries.filter(
      (e) =>
        e.raw.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q) ||
        e.service.toLowerCase().includes(q),
    );
  }

  static styles = css`
    :host { display: block; }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
      margin-bottom: 1rem;
    }
    h2 {
      margin: 0 auto 0 0;
      font-size: 1.05rem;
      font-weight: 600;
    }
    select, input[type="search"], button {
      background: var(--bg-panel, #1e293b);
      color: var(--fg, #f1f5f9);
      border: 1px solid var(--border, #334155);
      border-radius: 6px;
      padding: 0.4rem 0.65rem;
      font: inherit;
      font-size: 0.85rem;
    }
    input[type="search"] { min-width: 14rem; }
    button { cursor: pointer; }
    button:disabled { opacity: 0.55; cursor: default; }
    .err {
      color: #f87171;
      margin-bottom: 0.75rem;
      font-size: 0.88rem;
    }
    .log-box {
      background: var(--bg-panel, #0f172a);
      border: 1px solid var(--border, #334155);
      border-radius: 8px;
      overflow-x: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.8rem;
      line-height: 1.45;
    }
    .row {
      display: grid;
      grid-template-columns: 7.5rem 4.2rem 1fr;
      gap: 0.6rem;
      padding: 0.35rem 0.75rem;
      border-bottom: 1px solid rgba(148, 163, 184, 0.12);
    }
    .row:last-child { border-bottom: none; }
    .svc { color: #38bdf8; font-weight: 600; }
    .lvl {
      text-transform: uppercase;
      font-weight: 600;
      font-size: 0.72rem;
    }
    .lvl-error { color: #f87171; }
    .lvl-warn { color: #fbbf24; }
    .lvl-info { color: #94a3b8; }
    .lvl-debug { color: #64748b; }
    .raw {
      white-space: pre-wrap;
      word-break: break-word;
      color: #e2e8f0;
    }
    .empty {
      padding: 1.5rem;
      text-align: center;
      color: #94a3b8;
    }
  `;

  render() {
    const rows = this.filteredEntries();
    return html`
      <div class="toolbar">
        <h2>Daemon logs</h2>
        <select
          aria-label="Service"
          .value=${this.selectedService}
          @change=${(e: Event) => {
            this.selectedService = (e.target as HTMLSelectElement).value;
            void this.load();
          }}
        >
          <option value="all">All services</option>
          ${this.services.map((s) => html`<option value=${s}>${s}</option>`)}
        </select>

        <select
          aria-label="Level"
          .value=${this.selectedLevel}
          @change=${(e: Event) => {
            this.selectedLevel = (e.target as HTMLSelectElement).value;
            void this.load();
          }}
        >
          <option value="all">All levels</option>
          <option value="error">Error</option>
          <option value="warn">Warn</option>
          <option value="info">Info</option>
          <option value="debug">Debug</option>
        </select>

        <input
          type="search"
          placeholder="Filter text…"
          .value=${this.search}
          @input=${(e: Event) => {
            this.search = (e.target as HTMLInputElement).value;
          }}
        />

        <button ?disabled=${this.loading} @click=${() => void this.load()}>
          ${this.loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      ${this.error ? html`<div class="err">${this.error}</div>` : ""}

      <div class="log-box">
        ${rows.length === 0
          ? html`<div class="empty">${this.loading ? "Loading logs…" : "No log entries found."}</div>`
          : rows.map(
              (r) => html`
                <div class="row">
                  <span class="svc">${r.service}</span>
                  <span class="lvl lvl-${r.level}">${r.level}</span>
                  <span class="raw">${r.raw}</span>
                </div>
              `,
            )}
      </div>
    `;
  }
}

customElements.define("logs-view", LogsView);
