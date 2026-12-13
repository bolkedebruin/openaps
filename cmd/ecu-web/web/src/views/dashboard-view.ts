import { LitElement, html, css, nothing } from "lit";
import { api, type Fleet, type SystemStatus } from "../api.ts";
import { fmtWh, fmtW } from "../format.ts";
import { capFloorW, capCeilW, readbackCapW } from "../power.ts";
import type { PowerPoint } from "../components/power-chart.ts";
import "../components/fleet-gauge.ts";
import "../components/stat-card.ts";
import "../components/inverter-card.ts";
import "../components/ecu-clients-card.ts";
import "../components/power-chart.ts";

interface CTPhase {
  voltage_v: number;
  current_a: number;
  power_w: number;
  power_factor: number;
  energy_kwh: number;
}

interface CTChannel {
  channel: string;
  crc_ok: boolean;
  frequency_hz: number;
  total_power_w: number;
  phases?: {
    A?: CTPhase;
    B?: CTPhase;
    C?: CTPhase;
  };
}

interface CTSnapshot {
  status: string;
  error?: string;
  updated_at?: string;
  pv?: CTChannel;
  grid?: CTChannel;
  house_consumption_w?: number;
}

interface ExportLimitConfig {
  enabled: boolean;
  max_export_w: number;
  hysteresis_w: number;
  interval_sec: number;
}

interface ExportLimitStatus {
  config: ExportLimitConfig;
  state: string;
  grid_w: number;
  pv_w: number;
  house_w: number;
  target_array_w: number;
  total_nameplate_w: number;
  last_action?: string;
  last_updated?: string;
  last_error?: string;
}

/**
 * <dashboard-view .fleet=${} .system=${}> is the landing screen: an ECU
 * + connected-clients summary, the fleet output gauge, a multi-day power
 * chart, energy stats, and the per-inverter cards. It fetches the power
 * history itself (the gauge/cards stay live via the SSE-fed fleet prop).
 */
export class DashboardView extends LitElement {
  static properties = {
    fleet: { attribute: false },
    system: { attribute: false },
    names: { attribute: false },
    profiles: { attribute: false },
    history: { state: true },
    ct: { state: true },
    exportLimit: { state: true },
    elEnabled: { state: true },
    elMaxExportW: { state: true },
    elHysteresisW: { state: true },
    elIntervalSec: { state: true },
    elDirty: { state: true },
    elBusy: { state: true },
    elError: { state: true },
    elNotice: { state: true },
    arrayPendingCap: { state: true },
    arrayBusy: { state: true },
    arrayError: { state: true },
  };

  declare fleet: Fleet | null;
  declare system: SystemStatus | null;
  declare names: Record<string, string>;
  declare profiles: Record<string, string>;
  declare history: PowerPoint[];
  declare ct: CTSnapshot | null;
  declare exportLimit: ExportLimitStatus | null;
  declare elEnabled: boolean;
  declare elMaxExportW: number;
  declare elHysteresisW: number;
  declare elIntervalSec: number;
  declare elDirty: boolean;
  declare elBusy: boolean;
  declare elError: string;
  declare elNotice: string;
  declare arrayPendingCap: number | null; // optimistic array cap until read-back
  declare arrayBusy: boolean;
  declare arrayError: string;

  private timer: ReturnType<typeof setInterval> | null = null;
  private ctTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    super();
    this.fleet = null;
    this.system = null;
    this.names = {};
    this.profiles = {};
    this.history = [];
    this.ct = null;
    this.exportLimit = null;
    this.elEnabled = false;
    this.elMaxExportW = 0;
    this.elHysteresisW = 50;
    this.elIntervalSec = 15;
    this.elDirty = false;
    this.elBusy = false;
    this.elError = "";
    this.elNotice = "";
    this.arrayPendingCap = null;
    this.arrayBusy = false;
    this.arrayError = "";
  }

  private setArrayCap = async (e: Event) => {
    const watts = Math.round(Number((e.target as HTMLInputElement).value));
    if (!Number.isFinite(watts) || watts <= 0) return;
    this.arrayPendingCap = watts;
    this.arrayBusy = true;
    this.arrayError = "";
    try {
      const r = await api.setPower({ array: true, watts });
      const failed = (r.results ?? []).filter((x) => !x.ok);
      if (failed.length) {
        this.arrayError = `${failed.length} inverter(s) failed`;
      } else {
        const applied = (r.results ?? []).reduce((s, x) => s + x.applied_watts, 0);
        if (applied) this.arrayPendingCap = applied;
      }
    } catch (err) {
      this.arrayError = (err as Error).message || "failed";
    } finally {
      this.arrayBusy = false;
    }
  };

  connectedCallback(): void {
    super.connectedCallback();
    void this.loadHistory();
    void this.loadCT();
    void this.loadExportLimit();
    this.timer = setInterval(() => void this.loadHistory(), 60000);
    this.ctTimer = setInterval(() => {
      void this.loadCT();
      void this.loadExportLimit();
    }, 10000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.timer) clearInterval(this.timer);
    if (this.ctTimer) clearInterval(this.ctTimer);
    this.timer = null;
    this.ctTimer = null;
  }

  private async loadHistory() {
    try {
      this.history = await api.history();
    } catch {
      /* keep last history on a transient fetch error */
    }
  }

  // chartPoints is the recorded history plus a live "now" tip so the
  // chart's right edge tracks the SSE fleet value between history refreshes.
  private async loadExportLimit() {
    try {
      const res = await fetch("/api/export-limit", { cache: "no-store" });
      if (!res.ok) return;
      const st = (await res.json()) as ExportLimitStatus;
      this.exportLimit = st;
      if (!this.elDirty && st.config) {
        this.elEnabled = st.config.enabled;
        this.elMaxExportW = st.config.max_export_w;
        this.elHysteresisW = st.config.hysteresis_w;
        this.elIntervalSec = st.config.interval_sec;
      }
    } catch {
      /* keep last status on transient error */
    }
  }

  private saveExportLimit = async (override?: Partial<ExportLimitConfig>) => {
    const payload: ExportLimitConfig = {
      enabled: override?.enabled ?? this.elEnabled,
      max_export_w: Math.max(0, Math.round(override?.max_export_w ?? this.elMaxExportW)),
      hysteresis_w: Math.max(10, Math.round(override?.hysteresis_w ?? this.elHysteresisW)),
      interval_sec: Math.max(10, Math.round(override?.interval_sec ?? this.elIntervalSec)),
    };
    this.elBusy = true;
    this.elError = "";
    this.elNotice = "";
    try {
      const res = await fetch("/api/export-limit", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || `HTTP ${res.status}`);
      }
      const st = (await res.json()) as ExportLimitStatus;
      this.exportLimit = st;
      this.elEnabled = st.config.enabled;
      this.elMaxExportW = st.config.max_export_w;
      this.elHysteresisW = st.config.hysteresis_w;
      this.elIntervalSec = st.config.interval_sec;
      this.elDirty = false;
      this.elNotice = st.config.enabled
        ? st.config.max_export_w === 0
          ? "Zéro Export activé"
          : `Export limité à ${st.config.max_export_w} W`
        : "Régulation désactivée (100 % libéré)";
    } catch (err) {
      this.elError = (err as Error).message || "Erreur lors de l'enregistrement";
    } finally {
      this.elBusy = false;
    }
  };

  private applyPreset = (watts: number) => {
    this.elMaxExportW = watts;
    this.elEnabled = true;
    this.elDirty = true;
    void this.saveExportLimit({ enabled: true, max_export_w: watts });
  };

  connectedCallback(): void {
    super.connectedCallback();
    void this.loadHistory();
    void this.loadCT();
    void this.loadExportLimit();
    this.timer = setInterval(() => void this.loadHistory(), 60000);
    this.ctTimer = setInterval(() => {
      void this.loadCT();
      void this.loadExportLimit();
    }, 10000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.timer) clearInterval(this.timer);
    if (this.ctTimer) clearInterval(this.ctTimer);
    this.timer = null;
    this.ctTimer = null;
  }

  private async loadHistory() {
    try {
      this.history = await api.history();
    } catch {
      /* keep last history on a transient fetch error */
    }
  }

  private async loadCT() {
    try {
      const res = await fetch("/api/ct", { cache: "no-store" });
      if (!res.ok) return;
      this.ct = (await res.json()) as CTSnapshot;
    } catch {
      /* keep last CT reading on transient error */
    }
  }


  private async loadCT() {
    try {
      const res = await fetch("/api/ct", { cache: "no-store" });
      if (!res.ok) return;
      this.ct = (await res.json()) as CTSnapshot;
    } catch {
      /* keep last CT reading on transient error */
    }
  }


  private chartPoints(): PowerPoint[] {
    if (!this.fleet) return this.history;
    return [...this.history, { t: Date.now(), w: this.fleet.active_power_w }];
  }

  static styles = css`
    :host { display: block; }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    .chart { margin-bottom: 16px; }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
    .ct-panel { margin-bottom: 16px; }
    .ct-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
    .ct-box { background: var(--bar-bg); border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; }
    .ct-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin-bottom: 6px; }
    .ct-val { font-size: 22px; font-weight: 600; color: var(--text); }
    .ct-sub { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .ct-import { color: #f59e0b; }
    .ct-export { color: #22c55e; }
    .ct-pv { color: #38bdf8; }
    .el-panel { margin-bottom: 16px; }
    .el-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
    .el-head h2 { margin: 0; }
    .el-badge { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border); color: var(--muted); background: var(--bar-bg); }
    .el-badge.ok { color: #22c55e; border-color: #22c55e; }
    .el-badge.warn { color: #f59e0b; border-color: #f59e0b; }
    .el-badge.err { color: var(--err); border-color: var(--err); }
    .el-controls { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 14px; }
    .el-field label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 6px; }
    .el-field input[type="number"] { width: 115px; box-sizing: border-box; padding: 8px 10px; background: var(--bar-bg); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 14px; }
    .el-toggle { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: var(--bar-bg); border: 1px solid var(--border); border-radius: 8px; color: var(--text); font-size: 13px; cursor: pointer; }
    .el-toggle input { cursor: pointer; }
    .el-btn { padding: 8px 14px; border-radius: 8px; border: 1px solid var(--border); background: var(--bar-bg); color: var(--text); font-size: 13px; font-weight: 500; cursor: pointer; }
    .el-btn:hover:not(:disabled) { border-color: #38bdf8; }
    .el-btn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }
    .el-btn.primary:hover:not(:disabled) { background: #0369a1; }
    .el-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .el-presets { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .el-meta { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }
    .el-meta strong { color: var(--text); }
    .el-notice { color: #22c55e; font-size: 12px; margin-top: 8px; }
    .online { text-align: center; color: var(--muted); font-size: 12px; margin-top: 10px; }
    .arrcap { margin-top: 16px; }
    .arrcap label { display: block; color: var(--muted); font-size: 11px; margin-bottom: 6px; }
    .arrcap-row { display: flex; align-items: center; gap: 10px; }
    .arrcap input {
      width: 130px;
      box-sizing: border-box;
      padding: 9px 12px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
    }
    .arrcap input:disabled { opacity: 0.6; }
    .arrcap-max { color: var(--muted); font-size: 13px; }
    .caperr { color: var(--err); font-size: 12px; margin-top: 8px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .empty { color: var(--muted); padding: 32px; text-align: center; }
    @media (max-width: 720px) { .grid, .stats, .ct-grid { grid-template-columns: 1fr; } }
  `;

  private renderCT() {
    const ct = this.ct;
    if (!ct || ct.status !== "ok" || !ct.pv || !ct.grid) return nothing;
    const pvW = ct.pv.total_power_w ?? 0;
    const gridW = ct.grid.total_power_w ?? 0;
    const houseW = ct.house_consumption_w ?? 0;
    const isExport = gridW < 0;
    const pvA = ct.pv.phases?.A;
    const gridA = ct.grid.phases?.A;
    const voltage = gridA?.voltage_v ?? pvA?.voltage_v ?? 0;
    const freq = ct.grid.frequency_hz ?? ct.pv.frequency_hz ?? 0;

    return html`
      <div class="panel ct-panel">
        <h2>CT Meter</h2>
        <div class="ct-grid">
          <div class="ct-box">
            <div class="ct-label">PV (CT)</div>
            <div class="ct-val ct-pv">${fmtW(pvW)}</div>
            <div class="ct-sub">${pvA ? `${pvA.current_a.toFixed(2)} A · PF ${pvA.power_factor.toFixed(2)}` : ""}</div>
          </div>
          <div class="ct-box">
            <div class="ct-label">Grid (${isExport ? "Export" : "Import"})</div>
            <div class="ct-val ${isExport ? "ct-export" : "ct-import"}">${fmtW(Math.abs(gridW))}</div>
            <div class="ct-sub">${gridA ? `${gridA.current_a.toFixed(2)} A · ${gridA.energy_kwh.toFixed(1)} kWh` : ""}</div>
          </div>
          <div class="ct-box">
            <div class="ct-label">House</div>
            <div class="ct-val">${fmtW(houseW)}</div>
            <div class="ct-sub">Estimated load</div>
          </div>
          <div class="ct-box">
            <div class="ct-label">Grid AC</div>
            <div class="ct-val">${voltage.toFixed(1)} V</div>
            <div class="ct-sub">${freq.toFixed(2)} Hz</div>
          </div>
        </div>
      </div>
    `;
  }

  private renderExportLimit() {
    const st = this.exportLimit;
    const state = st?.state ?? "disabled";
    const badgeClass =
      state === "regulating" || state === "holding"
        ? "ok"
        : state === "ct_unavailable" || state === "no_inverters"
          ? "warn"
          : state === "error"
            ? "err"
            : "";

    const stateLabel: Record<string, string> = {
      disabled: "Désactivé",
      holding: "Actif (maintien)",
      regulating: "Actif (régulation)",
      ct_unavailable: "CT indisponible",
      no_inverters: "Aucun onduleur",
      error: "Erreur",
    };

    return html`
      <div class="panel el-panel">
        <div class="el-head">
          <h2>Zéro Export / Limite d'injection</h2>
          <span class="el-badge ${badgeClass}">${stateLabel[state] ?? state}</span>
        </div>

        <div class="el-controls">
          <label class="el-toggle">
            <input
              type="checkbox"
              .checked=${this.elEnabled}
              ?disabled=${this.elBusy}
              @change=${(e: Event) => {
                this.elEnabled = (e.target as HTMLInputElement).checked;
                this.elDirty = true;
              }}
            />
            <span>Activer la limite</span>
          </label>

          <div class="el-field">
            <label for="el-max">Export max (W)</label>
            <input
              id="el-max"
              type="number"
              min="0"
              step="50"
              .value=${String(this.elMaxExportW)}
              ?disabled=${this.elBusy}
              @input=${(e: Event) => {
                this.elMaxExportW = Math.max(0, Number((e.target as HTMLInputElement).value) || 0);
                this.elDirty = true;
              }}
            />
          </div>

          <div class="el-field">
            <label for="el-hyst">Hystérésis (W)</label>
            <input
              id="el-hyst"
              type="number"
              min="10"
              step="10"
              .value=${String(this.elHysteresisW)}
              ?disabled=${this.elBusy}
              @input=${(e: Event) => {
                this.elHysteresisW = Math.max(10, Number((e.target as HTMLInputElement).value) || 50);
                this.elDirty = true;
              }}
            />
          </div>

          <div class="el-field">
            <label for="el-int">Intervalle (s)</label>
            <input
              id="el-int"
              type="number"
              min="10"
              step="5"
              .value=${String(this.elIntervalSec)}
              ?disabled=${this.elBusy}
              @input=${(e: Event) => {
                this.elIntervalSec = Math.max(10, Number((e.target as HTMLInputElement).value) || 15);
                this.elDirty = true;
              }}
            />
          </div>

          <button
            class="el-btn primary"
            ?disabled=${this.elBusy}
            @click=${() => void this.saveExportLimit()}
          >
            ${this.elBusy ? "Enregistrement…" : "Appliquer"}
          </button>
        </div>

        <div class="el-presets">
          <button class="el-btn" ?disabled=${this.elBusy} @click=${() => this.applyPreset(0)}>
            Zéro Export (0 W)
          </button>
          <button class="el-btn" ?disabled=${this.elBusy} @click=${() => this.applyPreset(500)}>
            Max 500 W
          </button>
          <button class="el-btn" ?disabled=${this.elBusy} @click=${() => this.applyPreset(1000)}>
            Max 1000 W
          </button>
          ${st?.config?.enabled
            ? html`<button
                class="el-btn"
                ?disabled=${this.elBusy}
                @click=${() => void this.saveExportLimit({ enabled: false })}
              >
                Désactiver (100 %)
              </button>`
            : nothing}
        </div>

        ${st
          ? html`<div class="el-meta">
              <span>Consigne flotte : <strong>${st.target_array_w > 0 ? fmtW(st.target_array_w) : "—"}</strong>${st.total_nameplate_w > 0 ? ` / ${fmtW(st.total_nameplate_w)}` : ""}</span>
              ${st.last_action ? html`<span>Dernière action : <strong>${st.last_action}</strong></span>` : nothing}
            </div>`
          : nothing}
        ${this.elNotice ? html`<div class="el-notice">✓ ${this.elNotice}</div>` : nothing}
        ${this.elError ? html`<div class="caperr">⚠ ${this.elError}</div>` : nothing}
        ${st?.last_error ? html`<div class="caperr">⚠ ${st.last_error}</div>` : nothing}
      </div>
    `;
  }


  render() {
    const f = this.fleet;
    if (!f) return html`<div class="empty">Waiting for inv-driver…</div>`;
    const arrMax = f.inverters.reduce((s, inv) => s + capCeilW(inv), 0);
    const arrFloor = f.inverters.reduce((s, inv) => s + capFloorW(inv), 0);
    const arrReadback = f.inverters.reduce((s, inv) => s + (readbackCapW(inv) ?? capCeilW(inv)), 0);
    const arrCap = this.arrayPendingCap ?? arrReadback;
    return html`
      <div class="grid">
        <div class="panel">
          <h2>Array output</h2>
          <fleet-gauge .power=${f.active_power_w} .cap=${f.nameplate_total_w}></fleet-gauge>
          <div class="online">${f.online_count} / ${f.inverter_count} inverters online</div>
          ${arrMax > 0
            ? html`<div class="arrcap">
                <label for="arrcap">Total output cap ${autoLimitOn ? "(controlled by export limit)" : ""}</label>
                <div class="arrcap-row">
                  <input
                    id="arrcap"
                    type="number"
                    min=${arrFloor}
                    max=${arrMax}
                    step="10"
                    .value=${String(arrCap)}
                    ?disabled=${f.online_count === 0 || this.arrayBusy || autoLimitOn}
                    @change=${this.setArrayCap}
                  />
                  <span class="arrcap-max">W / ${fmtW(arrMax)}</span>
                </div>
                ${this.arrayError ? html`<div class="caperr">⚠ ${this.arrayError}</div>` : nothing}
              </div>`
            : nothing}
        </div>
        <div class="panel">
          <h2>ECU &amp; clients</h2>
          <ecu-clients-card .system=${this.system}></ecu-clients-card>
        </div>
      </div>

      ${this.renderCT()}
      ${this.renderExportLimit()}

      <div class="panel chart">
        <h2>Output</h2>
        <power-chart .points=${this.chartPoints()}></power-chart>
      </div>

      <div class="stats">
        <stat-card label="Today" value=${fmtWh(f.today_wh)}></stat-card>
        <stat-card label="This month" value=${fmtWh(f.month_wh)}></stat-card>
        <stat-card label="This year" value=${fmtWh(f.year_wh)}></stat-card>
        <stat-card label="Lifetime" value=${fmtWh(f.lifetime_wh)}></stat-card>
      </div>

      <h2>Inverters</h2>
      ${f.inverters.length
        ? html`<div class="cards">
            ${f.inverters.map(
              (inv) => html`<inverter-card
                .inverter=${inv}
                .name=${this.names?.[inv.uid] ?? ""}
                .profile=${this.profiles?.[inv.uid] ?? ""}
              ></inverter-card>`,
            )}
          </div>`
        : html`<div class="empty">No inverters discovered yet.</div>`}
      ${nothing}
    `;
  }
}

customElements.define("dashboard-view", DashboardView);
