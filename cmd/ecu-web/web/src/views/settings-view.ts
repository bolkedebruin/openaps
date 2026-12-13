import { LitElement, html, css, nothing } from "lit";
import { api, type Settings } from "../api.ts";
import "../components/settings-form.ts";
import "../components/account-security-form.ts";

interface PollingConfig {
  poll_interval: string;
  online_max_age: string;
  poll_options: string[];
  age_options: string[];
  restarted?: boolean;
  error?: string;
}

/**
 * <settings-view> fetches the current ECU settings, renders them in an
 * editable form, and writes changes back through inv-driver on save. Grid
 * profile selection lives on the Profiles screen.
 */
export class SettingsView extends LitElement {
  static properties = {
    settings: { state: true },
    hostname: { state: true },
    error: { state: true },
    notice: { state: true },
    loading: { state: true },
    saving: { state: true },
    polling: { state: true },
    pollInterval: { state: true },
    onlineMaxAge: { state: true },
    pollSaving: { state: true },
    pollNotice: { state: true },
    pollError: { state: true },
  };

  declare settings: Settings | null;
  declare hostname: string;
  declare error: string;
  declare notice: string;
  declare loading: boolean;
  declare saving: boolean;
  declare polling: PollingConfig | null;
  declare pollInterval: string;
  declare onlineMaxAge: string;
  declare pollSaving: boolean;
  declare pollNotice: string;
  declare pollError: string;

  constructor() {
    super();
    this.settings = null;
    this.hostname = "";
    this.error = "";
    this.notice = "";
    this.loading = false;
    this.saving = false;
    this.polling = null;
    this.pollInterval = "15s";
    this.onlineMaxAge = "60s";
    this.pollSaving = false;
    this.pollNotice = "";
    this.pollError = "";
  }

  static styles = css`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
      max-width: 560px;
    }
    .panel + .panel { margin-top: 22px; }
    h2 { font-size: 15px; margin: 0 0 16px; color: var(--text); }
    .banner { border-radius: 8px; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; }
    .banner.ok { color: var(--ok); border: 1px solid var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); }
    .banner.err { color: var(--err); border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .loading { color: var(--muted); font-size: 13px; }
    .hint { font-size: 12px; color: var(--muted); line-height: 1.45; margin: 0 0 14px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }
    .field label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
    .field select {
      width: 100%;
      padding: 9px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
    }
    .btn {
      padding: 9px 16px;
      border-radius: 8px;
      border: 1px solid #0284c7;
      background: #0284c7;
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
    void this.loadHostname();
    void this.loadPolling();
  }

  private async load() {
    this.loading = true;
    try {
      const res = await api.getSettings();
      this.settings = res.settings ?? null;
      this.error = res.error ?? "";
    } catch (e) {
      this.error = (e as Error).message;
    } finally {
      this.loading = false;
    }
  }

  private async loadHostname() {
    try {
      const sys = await api.system();
      this.hostname = sys?.ecu?.hostname ?? "";
    } catch {
      // best-effort; hostname is only a suggestion
      this.hostname = "";
    }
  }

  private onSave = async (e: CustomEvent<Settings>) => {
    this.saving = true;
    this.notice = "";
    this.error = "";
    try {
      this.settings = await api.saveSettings(e.detail);
      this.notice = "Settings saved.";
    } catch (err) {
      this.error = (err as Error).message;
    } finally {
      this.saving = false;
      await this.load();
    }
  };

  private async loadPolling() {
    try {
      const res = await fetch("/api/polling", { cache: "no-store" });
      if (!res.ok) return;
      const cfg = (await res.json()) as PollingConfig;
      this.polling = cfg;
      this.pollInterval = cfg.poll_interval || "15s";
      this.onlineMaxAge = cfg.online_max_age || "60s";
    } catch {
      // ignore
    }
  }

  private savePolling = async () => {
    this.pollSaving = true;
    this.pollNotice = "";
    this.pollError = "";
    try {
      const res = await fetch("/api/polling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          poll_interval: this.pollInterval,
          online_max_age: this.onlineMaxAge,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const cfg = (await res.json()) as PollingConfig;
      if (cfg.error) {
        this.pollError = cfg.error;
      } else {
        this.polling = cfg;
        this.pollNotice = cfg.restarted
          ? `Polling interval saved (${cfg.poll_interval}) — restarting inv-driver (reconnects within ~5s).`
          : "No changes detected.";
      }
    } catch (err) {
      this.pollError = err instanceof Error ? err.message : String(err);
    } finally {
      this.pollSaving = false;
    }
  };

  render() {
    const pollOpts = this.polling?.poll_options ?? ["5s", "10s", "15s", "30s", "60s", "120s"];
    const ageOpts = this.polling?.age_options ?? ["30s", "60s", "90s", "120s", "180s", "300s"];

    return html`
      <div class="panel">
        <h2>ECU settings</h2>
        ${this.notice ? html`<div class="banner ok">${this.notice}</div>` : nothing}
        ${this.error ? html`<div class="banner err">⚠ ${this.error}</div>` : nothing}
        ${this.loading && !this.settings
          ? html`<div class="loading">Loading…</div>`
          : html`<settings-form
              .settings=${this.settings ?? { ecu_id: "", mac: "", pan_override: "", zigbee_type: "apsystems" }}
              .hostname=${this.hostname}
              @save=${this.onSave}
            ></settings-form>`}
      </div>

      <div class="panel">
        <h2>Polling frequency</h2>
        <p class="hint">
          Sets how often <code>inv-driver</code> polls each inverter over ZigBee and the timeout before an unresponsive inverter is marked <em>offline</em> in SunSpec (recommended: at least 4× the polling interval).
        </p>
        ${this.pollNotice ? html`<div class="banner ok">${this.pollNotice}</div>` : nothing}
        ${this.pollError ? html`<div class="banner err">⚠ ${this.pollError}</div>` : nothing}
        <div class="grid">
          <div class="field">
            <label for="poll-int">Inverter polling interval</label>
            <select
              id="poll-int"
              .value=${this.pollInterval}
              @change=${(e: Event) => (this.pollInterval = (e.target as HTMLSelectElement).value)}
            >
              ${pollOpts.map((v) => html`<option value=${v} ?selected=${v === this.pollInterval}>Every ${v}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="age-max">SunSpec offline timeout</label>
            <select
              id="age-max"
              .value=${this.onlineMaxAge}
              @change=${(e: Event) => (this.onlineMaxAge = (e.target as HTMLSelectElement).value)}
            >
              ${ageOpts.map((v) => html`<option value=${v} ?selected=${v === this.onlineMaxAge}>${v}</option>`)}
            </select>
          </div>
        </div>
        <button class="btn" ?disabled=${this.pollSaving} @click=${this.savePolling}>
          ${this.pollSaving ? "Applying…" : "Apply & restart"}
        </button>
      </div>
      <div class="panel">
        <h2>Account &amp; security</h2>
        <account-security-form></account-security-form>
      </div>
    `;
  }
}

customElements.define("settings-view", SettingsView);
