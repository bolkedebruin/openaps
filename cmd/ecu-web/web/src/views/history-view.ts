import { LitElement, html, css, nothing, svg } from "lit";
import { api, type Fleet } from "../api.ts";
import { fmtWh } from "../format.ts";
import type { PowerPoint } from "../components/power-chart.ts";
import "../components/stat-card.ts";

interface EnergyBar {
  key: string;
  label: string;
  wh: number;
}

interface ChannelEnergy {
  channel: number;
  wh: number;
}

interface InverterEnergy {
  uid: string;
  model: string;
  total_wh: number;
  channels: ChannelEnergy[];
}

interface EnergyHistoryResp {
  mode: string;
  uid?: string;
  uids?: string[];
  total_wh: number;
  bars: EnergyBar[];
  series_by_uid?: Record<string, EnergyBar[]>;
  inverters: InverterEnergy[];
  available_months: string[];
  available_years: string[];
  error?: string;
}

interface InvPoint {
  t: number;
  ac_w: number;
  grid_v: number;
  bus_v: number;
  freq_hz: number;
  temp_c?: number;
  rssi: number;
  lqi: number;
  p1_w: number;
  p1_v: number;
  p1_a: number;
  p2_w: number;
  p2_v: number;
  p2_a: number;
}

type HistoryTab = "day" | "month" | "year" | "all" | "custom";
type ChartStyle = "line" | "bar" | "detail";

type SeriesId =
  | "ac_w"
  | "p1_w"
  | "p2_w"
  | "p1_v"
  | "p2_v"
  | "p1_a"
  | "p2_a"
  | "grid_v"
  | "bus_v"
  | "temp_c"
  | "freq_hz"
  | "rssi"
  | "lqi";

interface SeriesSpec {
  id: SeriesId;
  label: string;
  shortLabel: string;
  color: string;
  unit: string;
  zeroBase?: boolean;
  get: (p: InvPoint) => number | null;
}

const DS3_COLORS = ["#38bdf8", "#22c55e", "#f59e0b", "#c084fc", "#f87171", "#2dd4bf", "#fb923c", "#a3e635"];

const ALL_SERIES: SeriesSpec[] = [
  { id: "ac_w", label: "Puissance AC", shortLabel: "AC", color: "#38bdf8", unit: "W", zeroBase: true, get: (p) => p.ac_w },
  { id: "p1_w", label: "Puissance P1", shortLabel: "P1", color: "#22c55e", unit: "W", zeroBase: true, get: (p) => p.p1_w },
  { id: "p2_w", label: "Puissance P2", shortLabel: "P2", color: "#f59e0b", unit: "W", zeroBase: true, get: (p) => p.p2_w },
  { id: "p1_v", label: "Tension DC P1", shortLabel: "V DC1", color: "#4ade80", unit: "V", get: (p) => p.p1_v },
  { id: "p2_v", label: "Tension DC P2", shortLabel: "V DC2", color: "#fbbf24", unit: "V", get: (p) => p.p2_v },
  { id: "p1_a", label: "Courant DC P1", shortLabel: "I DC1", color: "#10b981", unit: "A", zeroBase: true, get: (p) => p.p1_a },
  { id: "p2_a", label: "Courant DC P2", shortLabel: "I DC2", color: "#f97316", unit: "A", zeroBase: true, get: (p) => p.p2_a },
  { id: "grid_v", label: "Tension AC", shortLabel: "V AC", color: "#60a5fa", unit: "V", get: (p) => p.grid_v },
  { id: "bus_v", label: "Tension Bus", shortLabel: "V Bus", color: "#c084fc", unit: "V", get: (p) => p.bus_v },
  { id: "temp_c", label: "Température", shortLabel: "Temp", color: "#f87171", unit: "°C", get: (p) => (p.temp_c !== undefined ? p.temp_c : null) },
  { id: "freq_hz", label: "Fréquence", shortLabel: "Hz", color: "#2dd4bf", unit: "Hz", get: (p) => p.freq_hz },
  { id: "rssi", label: "RSSI", shortLabel: "RSSI", color: "#818cf8", unit: "", get: (p) => p.rssi },
  { id: "lqi", label: "LQI", shortLabel: "LQI", color: "#a3e635", unit: "", get: (p) => p.lqi },
];

interface PlottedLine {
  key: string;
  label: string;
  color: string;
  unit: string;
  zeroBase?: boolean;
  pts: { t: number; v: number }[];
}

export class HistoryView extends LitElement {
  static properties = {
    fleet: { attribute: false },
    tab: { state: true },
    chartStyle: { state: true },
    selectedUIDs: { state: true },
    selectedSeries: { state: true },
    hoverIdx: { state: true },
    hoverBarIdx: { state: true },
    showGuide: { state: true },
    ym: { state: true },
    year: { state: true },
    fromDate: { state: true },
    toDate: { state: true },
    data: { state: true },
    powerPoints: { state: true },
    invSeries: { state: true },
    loading: { state: true },
    error: { state: true },
  };

  declare fleet: Fleet | null;
  declare tab: HistoryTab;
  declare chartStyle: ChartStyle;
  declare selectedUIDs: string[];
  declare selectedSeries: SeriesId[];
  declare hoverIdx: number | null;
  declare hoverBarIdx: number | null;
  declare showGuide: boolean;
  declare ym: string;
  declare year: string;
  declare fromDate: string;
  declare toDate: string;
  declare data: EnergyHistoryResp | null;
  declare powerPoints: PowerPoint[];
  declare invSeries: Record<string, InvPoint[]>;
  declare loading: boolean;
  declare error: string;

  constructor() {
    super();
    const now = new Date();
    const yyyy = String(now.getFullYear());
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    this.fleet = null;
    this.tab = "month";
    this.chartStyle = "bar";
    this.selectedUIDs = [];
    this.selectedSeries = ["ac_w"];
    this.hoverIdx = null;
    this.hoverBarIdx = null;
    this.showGuide = false;
    this.ym = `${yyyy}-${mm}`;
    this.year = yyyy;
    this.fromDate = `${yyyy}-${mm}-01`;
    this.toDate = `${yyyy}-${mm}-${dd}`;
    this.data = null;
    this.powerPoints = [];
    this.invSeries = {};
    this.loading = false;
    this.error = "";
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  private colorForUID(uid: string): string {
    const invs = this.data?.inverters ?? [];
    const idx = invs.findIndex((i) => i.uid === uid);
    return DS3_COLORS[(idx >= 0 ? idx : 0) % DS3_COLORS.length];
  }

  private shortUID(uid: string): string {
    return uid.length > 6 ? `…${uid.slice(-6)}` : uid;
  }

  private selectTab(tab: HistoryTab) {
    this.tab = tab;
    this.hoverIdx = null;
    this.hoverBarIdx = null;
    if (tab === "custom") {
      this.chartStyle = "detail";
    } else if (tab !== "day") {
      this.chartStyle = "bar";
    }
    void this.load();
  }

  private toggleUID(uid: string) {
    if (this.selectedUIDs.includes(uid)) {
      this.selectedUIDs = this.selectedUIDs.filter((u) => u !== uid);
    } else {
      this.selectedUIDs = [...this.selectedUIDs, uid];
    }
    if (this.selectedUIDs.length === 1 && this.selectedSeries.length === 1 && this.selectedSeries[0] === "ac_w") {
      this.selectedSeries = ["ac_w", "p1_w", "p2_w"];
    } else if (this.selectedUIDs.length > 1 && this.selectedSeries.length > 1) {
      this.selectedSeries = [this.selectedSeries[0]];
    }
    void this.load();
  }

  private selectAllDS3() {
    const invs = this.data?.inverters ?? [];
    this.selectedUIDs = invs.map((i) => i.uid);
    if (this.selectedSeries.length > 1) {
      this.selectedSeries = [this.selectedSeries[0]];
    }
    void this.load();
  }

  private selectFleetOnly() {
    this.selectedUIDs = [];
    void this.load();
  }

  private toggleSeries(id: SeriesId) {
    if (this.selectedSeries.includes(id)) {
      if (this.selectedSeries.length === 1) return;
      this.selectedSeries = this.selectedSeries.filter((s) => s !== id);
    } else {
      this.selectedSeries = [...this.selectedSeries, id];
    }
  }

  private setPresetGroup(ids: SeriesId[]) {
    this.selectedSeries = [...ids];
  }

  private async load() {
    this.loading = true;
    this.error = "";
    this.hoverIdx = null;
    this.hoverBarIdx = null;
    try {
      if (!this.data) {
        const initRes = await fetch("/api/energy-history?mode=month", { cache: "no-store" });
        if (initRes.ok) this.data = (await initRes.json()) as EnergyHistoryResp;
      }

      if (this.tab === "day") {
        if (this.selectedUIDs.length > 0) {
          const params = new URLSearchParams({ uids: this.selectedUIDs.join(",") });
          const res = await fetch(`/api/inverter-history?${params.toString()}`, { cache: "no-store" });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const j = (await res.json()) as { series?: Record<string, InvPoint[]> };
          this.invSeries = j.series ?? {};
        } else {
          this.powerPoints = await api.history();
        }
        return;
      }

      const params = new URLSearchParams({ mode: this.tab });
      if (this.selectedUIDs.length > 0) params.set("uids", this.selectedUIDs.join(","));
      if (this.tab === "month") params.set("ym", this.ym);
      if (this.tab === "year") params.set("year", this.year);
      if (this.tab === "custom") {
        params.set("from", this.fromDate);
        params.set("to", this.toDate);
      }

      const res = await fetch(`/api/energy-history?${params.toString()}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as EnergyHistoryResp;
      this.data = json;
      if (json.error) this.error = json.error;

      if (this.tab === "custom") {
        const targetUIDs =
          this.selectedUIDs.length > 0
            ? this.selectedUIDs
            : (json.inverters ?? []).map((i) => i.uid);
        const pInv = new URLSearchParams({
          from: this.fromDate,
          to: this.toDate,
        });
        if (targetUIDs.length > 0) pInv.set("uids", targetUIDs.join(","));
        const rInv = await fetch(`/api/inverter-history?${pInv.toString()}`, { cache: "no-store" });
        if (rInv.ok) {
          const jInv = (await rInv.json()) as { series?: Record<string, InvPoint[]> };
          this.invSeries = jInv.series ?? {};
          const hasDetail = Object.values(this.invSeries).some((arr) => (arr?.length ?? 0) >= 2);
          if (!hasDetail && this.chartStyle === "detail") {
            this.chartStyle = "line";
          }
        }
      }
    } catch (err) {
      this.error = (err as Error).message || "Erreur de chargement";
    } finally {
      this.loading = false;
    }
  }

  private exportCSV = () => {
    let lines: string[] = [];
    const scope =
      this.selectedUIDs.length === 0
        ? "flotte"
        : this.selectedUIDs.length === 1
          ? `ds3-${this.selectedUIDs[0]}`
          : `multi-${this.selectedUIDs.length}ds3`;
    let filename = `openaps-${scope}-${this.tab}.csv`;

    const activeUIDs =
      this.selectedUIDs.length > 0 ? this.selectedUIDs : Object.keys(this.invSeries);

    if (this.tab === "day" || (this.tab === "custom" && this.chartStyle === "detail")) {
      if (activeUIDs.length > 0) {
        lines = ["uid;horodatage;ac_w;p1_w;p2_w;p1_v;p2_v;p1_a;p2_a;grid_v;bus_v;freq_hz;temp_c;rssi;lqi"];
        for (const uid of activeUIDs) {
          for (const p of this.invSeries[uid] ?? []) {
            lines.push(
              [
                uid,
                new Date(p.t).toISOString(),
                p.ac_w,
                p.p1_w,
                p.p2_w,
                p.p1_v,
                p.p2_v,
                p.p1_a,
                p.p2_a,
                p.grid_v,
                p.bus_v,
                p.freq_hz,
                p.temp_c ?? "",
                p.rssi,
                p.lqi,
              ].join(";"),
            );
          }
        }
      } else {
        lines = ["horodatage;puissance_w"];
        for (const p of this.powerPoints) {
          lines.push(`${new Date(p.t).toISOString()};${Math.round(p.w)}`);
        }
      }
    } else {
      const bars = this.data?.bars ?? [];
      lines = ["periode;total_wh;total_kwh"];
      for (const b of bars) {
        lines.push(`${b.key};${b.wh.toFixed(1)};${(b.wh / 1000).toFixed(3)}`);
      }
      if (this.tab === "month") filename = `openaps-${scope}-${this.ym}.csv`;
      if (this.tab === "year") filename = `openaps-${scope}-${this.year}.csv`;
      if (this.tab === "custom") filename = `openaps-${scope}-${this.fromDate}_${this.toDate}.csv`;
    }

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  private handleTimeMove(e: MouseEvent | TouchEvent, timestamps: number[]) {
    if (timestamps.length < 2) return;
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0]?.clientX ?? rect.left : e.clientX;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(rect.width, 1)));
    const minT = timestamps[0];
    const maxT = timestamps[timestamps.length - 1];
    const targetT = minT + ratio * (maxT - minT);

    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < timestamps.length; i++) {
      const d = Math.abs(timestamps[i] - targetT);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    this.hoverIdx = bestIdx;
  }

  private handleBarMove(e: MouseEvent | TouchEvent, count: number) {
    if (count < 1) return;
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0]?.clientX ?? rect.left : e.clientX;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(rect.width, 1)));
    this.hoverBarIdx = count === 1 ? 0 : Math.round(ratio * (count - 1));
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
      margin-bottom: 12px;
    }
    .head h2 { margin: 0; }
    .head-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    .ds3-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
      padding: 10px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      margin-bottom: 14px;
    }
    .ds3-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); margin-right: 4px; }
    .ds3-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      font-family: var(--mono);
      font-size: 11px;
      cursor: pointer;
    }
    .ds3-chip.active {
      border-color: var(--accent);
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      color: var(--text);
      font-weight: 600;
    }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--muted);
      font-size: 12px;
      cursor: pointer;
    }
    .tab.active {
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      border-color: var(--accent);
      color: var(--text);
      font-weight: 600;
    }
    .dot-chip { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .presets { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 12px; color: var(--muted); }
    .mini-btn {
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--muted);
      font-size: 11px;
      cursor: pointer;
    }
    .mini-btn:hover { color: var(--text); border-color: var(--accent); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .filters-left { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
    .field label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 4px; }
    select, .field input {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
    }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid #0284c7;
      background: #0284c7;
      color: #fff;
      font-size: 13px;
      cursor: pointer;
    }
    .btn.secondary {
      border-color: var(--border);
      background: var(--bar-bg);
      color: var(--text);
    }
    .btn.secondary:hover { border-color: #38bdf8; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 16px; }
    .bars-wrap { overflow-x: auto; padding: 12px 4px 4px; }
    .bars {
      display: flex;
      align-items: flex-end;
      gap: 6px;
      height: 220px;
      min-width: 100%;
      border-bottom: 1px solid var(--border);
      padding-bottom: 6px;
    }
    .bar-col {
      flex: 1 1 28px;
      min-width: 24px;
      max-width: 64px;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      gap: 4px;
    }
    .bar-val { font-size: 10px; color: var(--muted); white-space: nowrap; }
    .bar-fill {
      width: 100%;
      background: #38bdf8;
      border-radius: 4px 4px 0 0;
      min-height: 2px;
      transition: height 0.2s ease;
    }
    .bar-lbl { font-size: 11px; color: var(--muted); margin-top: 4px; white-space: nowrap; }
    .legend { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 10px; font-size: 12px; color: var(--muted); }
    .legend-item { display: flex; align-items: center; gap: 6px; }
    .swatch { width: 10px; height: 3px; border-radius: 2px; }

    .chart-shell {
      display: grid;
      grid-template-columns: 64px 1fr;
      gap: 8px;
      align-items: stretch;
    }
    .y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: right;
      font-size: 11px;
      font-family: var(--mono);
      color: var(--muted);
      padding: 4px 0 22px;
      user-select: none;
    }
    .chart-main { display: flex; flex-direction: column; min-width: 0; }
    .chart-box {
      position: relative;
      height: 240px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: crosshair;
      touch-action: none;
    }
    svg.chart { width: 100%; height: 100%; display: block; border-radius: 8px; }
    .x-axis {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      font-family: var(--mono);
      color: var(--muted);
      padding-top: 6px;
      user-select: none;
    }
    .grafana-tip {
      position: absolute;
      top: 10px;
      z-index: 10;
      min-width: 195px;
      max-width: 280px;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(148, 163, 184, 0.35);
      border-radius: 8px;
      padding: 8px 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      pointer-events: none;
      font-size: 12px;
      color: #f8fafc;
    }
    .tip-time {
      font-family: var(--mono);
      font-size: 11px;
      color: #94a3b8;
      border-bottom: 1px solid rgba(148, 163, 184, 0.2);
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    .tip-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      line-height: 1.45;
    }
    .tip-lbl { display: flex; align-items: center; gap: 6px; color: #cbd5e1; }
    .tip-val { font-family: var(--mono); font-weight: 600; color: #fff; }

    .guide-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 10px;
      margin-top: 12px;
    }
    .guide-item {
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.45;
    }
    .guide-item strong { color: var(--text); display: block; margin-bottom: 3px; }
    .guide-item span { color: var(--muted); }

    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); }
    th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    .mono { font-family: var(--mono); font-size: 12px; }
    .row-click { cursor: pointer; }
    .row-click:hover { background: var(--bar-bg); }
    .row-click.selected { background: color-mix(in srgb, var(--accent) 12%, transparent); }
    .empty { color: var(--muted); font-size: 13px; padding: 24px 0; text-align: center; }
    .err { color: var(--err); font-size: 13px; margin-bottom: 12px; }
    @media (max-width: 720px) {
      .stats { grid-template-columns: 1fr; }
      .chart-shell { grid-template-columns: 52px 1fr; }
    }
  `;

  private fmtDateTime(t: number) {
    const d = new Date(t);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm} ${hh}:${mi}`;
  }

  private renderFleetDayChart() {
    const pts = this.powerPoints;
    if (pts.length < 2) {
      return html`<div class="empty">En attente de points de puissance pour la flotte aujourd'hui…</div>`;
    }

    const W = 800;
    const H = 240;
    const minT = pts[0].t;
    const maxT = Math.max(pts[pts.length - 1].t, minT + 1);
    const maxW = Math.max(...pts.map((p) => p.w), 50);

    const xOf = (t: number) => ((t - minT) / (maxT - minT)) * W;
    const yOf = (w: number) => H - (w / maxW) * (H - 16) - 6;

    const coords = pts.map((p) => `${xOf(p.t).toFixed(1)},${yOf(p.w).toFixed(1)}`);
    const areaCoords = [`0,${H}`, ...coords, `${W},${H}`];

    const timestamps = pts.map((p) => p.t);
    const hIdx = this.hoverIdx !== null && this.hoverIdx < pts.length ? this.hoverIdx : null;
    const hp = hIdx !== null ? pts[hIdx] : null;
    const hoverPct = hp ? ((hp.t - minT) / (maxT - minT)) * 100 : 0;

    return html`
      <div class="chart-shell">
        <div class="y-axis">
          <span>${Math.round(maxW)} W</span>
          <span>${Math.round(maxW * 0.75)} W</span>
          <span>${Math.round(maxW * 0.5)} W</span>
          <span>${Math.round(maxW * 0.25)} W</span>
          <span>0 W</span>
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(e: MouseEvent) => this.handleTimeMove(e, timestamps)}
            @touchmove=${(e: TouchEvent) => this.handleTimeMove(e, timestamps)}
            @mouseleave=${() => (this.hoverIdx = null)}
          >
            <svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
              ${[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const y = 10 + f * (H - 16);
                return svg`<line x1="0" y1=${y} x2=${W} y2=${y} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
              })}
              <polygon fill="rgba(56,189,248,0.16)" points=${areaCoords.join(" ")} />
              <polyline fill="none" stroke="#38bdf8" stroke-width="2.2" points=${coords.join(" ")} />
              ${hp
                ? svg`
                    <line x1=${xOf(hp.t)} y1="0" x2=${xOf(hp.t)} y2=${H} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />
                    <circle cx=${xOf(hp.t)} cy=${yOf(hp.w)} r="4.5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5" />
                  `
                : nothing}
            </svg>
            ${hp
              ? html`<div
                  class="grafana-tip"
                  style=${hoverPct > 65 ? `right: ${100 - hoverPct + 2}%` : `left: ${hoverPct + 2}%`}
                >
                  <div class="tip-time">${this.fmtDateTime(hp.t)}</div>
                  <div class="tip-row">
                    <span class="tip-lbl"><span class="dot-chip" style="background:#38bdf8"></span>Flotte AC</span>
                    <span class="tip-val">${Math.round(hp.w)} W</span>
                  </div>
                </div>`
              : nothing}
          </div>
          <div class="x-axis">
            ${[0, 0.25, 0.5, 0.75, 1].map((f) => html`<span>${this.fmtDateTime(minT + f * (maxT - minT))}</span>`)}
          </div>
        </div>
      </div>
    `;
  }

  private buildPlottedLines(targetUIDs: string[]): PlottedLine[] {
    const specs = ALL_SERIES.filter((s) => this.selectedSeries.includes(s.id));
    const multiUID = targetUIDs.length > 1;
    const lines: PlottedLine[] = [];

    for (const uid of targetUIDs) {
      const pts = this.invSeries[uid] ?? [];
      if (!pts.length) continue;
      const uidColor = this.colorForUID(uid);
      for (const sp of specs) {
        const validPts: { t: number; v: number }[] = [];
        for (const p of pts) {
          const v = sp.get(p);
          if (v !== null && Number.isFinite(v)) {
            validPts.push({ t: p.t, v });
          }
        }
        if (!validPts.length) continue;
        lines.push({
          key: `${uid}:${sp.id}`,
          label: multiUID
            ? `${this.shortUID(uid)} · ${sp.shortLabel}`
            : sp.shortLabel,
          color: multiUID && specs.length === 1 ? uidColor : multiUID ? uidColor : sp.color,
          unit: sp.unit,
          zeroBase: sp.zeroBase,
          pts: validPts,
        });
      }
    }
    return lines;
  }

  private renderMultiInverterDetailChart(targetUIDs: string[]) {
    const lines = this.buildPlottedLines(targetUIDs);

    return html`
      <div class="presets">
        <span>Mesures :</span>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["ac_w"])}>Puissance AC</button>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["ac_w", "p1_w", "p2_w"])}>AC + P1 + P2</button>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["p1_v", "p2_v"])}>Tension DC</button>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["grid_v"])}>Tension AC</button>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["temp_c"])}>Température</button>
        <button class="mini-btn" @click=${() => this.setPresetGroup(["rssi", "lqi"])}>RSSI / LQI</button>
      </div>

      <div class="tabs">
        ${ALL_SERIES.map((s) => {
          const active = this.selectedSeries.includes(s.id);
          return html`<button
            class="tab ${active ? "active" : ""}"
            @click=${() => this.toggleSeries(s.id)}
          >
            <span class="dot-chip" style="background:${s.color}"></span>
            <span>${s.label}</span>
          </button>`;
        })}
      </div>

      ${lines.length === 0 || lines.every((l) => l.pts.length < 2)
        ? html`<div class="empty">Aucun point détaillé disponible sur cette plage (collecte en direct 1 pt/min conservée sur 7 jours).</div>`
        : this.renderPlottedLinesSVG(lines)}
    `;
  }

  private renderPlottedLinesSVG(lines: PlottedLine[]) {
    const W = 800;
    const H = 240;
    const padT = 10;
    const padB = 10;

    let minT = Infinity;
    let maxT = -Infinity;
    const allTsSet = new Set<number>();

    for (const l of lines) {
      for (const p of l.pts) {
        if (p.t < minT) minT = p.t;
        if (p.t > maxT) maxT = p.t;
        allTsSet.add(p.t);
      }
    }
    if (!Number.isFinite(minT)) return nothing;
    if (maxT <= minT) maxT = minT + 1;
    const timestamps = Array.from(allTsSet).sort((a, b) => a - b);

    const units = new Set(lines.map((l) => l.unit));
    const sharedUnit = units.size === 1 ? lines[0].unit : null;

    const bounds = new Map<string, { min: number; max: number }>();
    let globalMin = Infinity;
    let globalMax = -Infinity;

    for (const l of lines) {
      let minV = Infinity;
      let maxV = -Infinity;
      for (const p of l.pts) {
        if (p.v < minV) minV = p.v;
        if (p.v > maxV) maxV = p.v;
      }
      if (l.zeroBase && minV > 0) minV = 0;
      if (maxV <= minV) maxV = minV + 1;
      bounds.set(l.key, { min: minV, max: maxV });
      if (minV < globalMin) globalMin = minV;
      if (maxV > globalMax) globalMax = maxV;
    }

    if (sharedUnit !== null) {
      for (const k of bounds.keys()) {
        bounds.set(k, { min: globalMin, max: globalMax });
      }
    }

    const xOf = (t: number) => ((t - minT) / (maxT - minT)) * W;
    const yOf = (v: number, minV: number, maxV: number) =>
      padT + (1 - (v - minV) / (maxV - minV)) * (H - padT - padB);

    const yAxisLabels =
      sharedUnit !== null
        ? [1, 0.75, 0.5, 0.25, 0].map((f) => {
            const val = globalMin + f * (globalMax - globalMin);
            return `${val >= 100 ? Math.round(val) : val.toFixed(1)}${sharedUnit ? ` ${sharedUnit}` : ""}`;
          })
        : ["100 %", "75 %", "50 %", "25 %", "0 %"];

    const hIdx = this.hoverIdx !== null && this.hoverIdx < timestamps.length ? this.hoverIdx : null;
    const hoverT = hIdx !== null ? timestamps[hIdx] : timestamps[timestamps.length - 1];
    const hoverPct = hIdx !== null ? ((hoverT - minT) / (maxT - minT)) * 100 : 0;

    const nearestPoint = (pts: { t: number; v: number }[], targetT: number) => {
      let best = pts[0];
      let dist = Math.abs(pts[0].t - targetT);
      for (let i = 1; i < pts.length; i++) {
        const d = Math.abs(pts[i].t - targetT);
        if (d < dist) {
          dist = d;
          best = pts[i];
        }
      }
      return dist <= 180000 ? best : null;
    };

    return html`
      <div class="legend">
        ${lines.map((l) => {
          const b = bounds.get(l.key);
          const np = nearestPoint(l.pts, hoverT);
          const rangeTxt = b ? ` [${b.min.toFixed(1)}..${b.max.toFixed(1)}${l.unit ? ` ${l.unit}` : ""}]` : "";
          return html`<span class="legend-item">
            <span class="swatch" style="background:${l.color}"></span>
            <span>
              ${l.label} :
              <strong>${np ? `${np.v}${l.unit ? ` ${l.unit}` : ""}` : "—"}</strong>
              ${rangeTxt}
            </span>
          </span>`;
        })}
      </div>

      <div class="chart-shell">
        <div class="y-axis">
          ${yAxisLabels.map((lbl) => html`<span>${lbl}</span>`)}
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(e: MouseEvent) => this.handleTimeMove(e, timestamps)}
            @touchmove=${(e: TouchEvent) => this.handleTimeMove(e, timestamps)}
            @mouseleave=${() => (this.hoverIdx = null)}
          >
            <svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
              ${[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const y = padT + f * (H - padT - padB);
                return svg`<line x1="0" y1=${y} x2=${W} y2=${y} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
              })}
              ${lines.map((l) => {
                const b = bounds.get(l.key);
                if (!b || l.pts.length < 2) return nothing;
                const coords = l.pts.map((p) => `${xOf(p.t).toFixed(1)},${yOf(p.v, b.min, b.max).toFixed(1)}`);
                return svg`<polyline fill="none" stroke=${l.color} stroke-width="2" points=${coords.join(" ")} />`;
              })}
              ${hIdx !== null
                ? svg`
                    <line x1=${xOf(hoverT)} y1="0" x2=${xOf(hoverT)} y2=${H} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />
                    ${lines.map((l) => {
                      const b = bounds.get(l.key);
                      const np = nearestPoint(l.pts, hoverT);
                      if (!b || !np) return nothing;
                      return svg`<circle cx=${xOf(np.t)} cy=${yOf(np.v, b.min, b.max)} r="4" fill=${l.color} stroke="#0f172a" stroke-width="1.5" />`;
                    })}
                  `
                : nothing}
            </svg>

            ${hIdx !== null
              ? html`<div
                  class="grafana-tip"
                  style=${hoverPct > 62 ? `right: ${100 - hoverPct + 2}%` : `left: ${hoverPct + 2}%`}
                >
                  <div class="tip-time">${this.fmtDateTime(hoverT)}</div>
                  ${lines.map((l) => {
                    const np = nearestPoint(l.pts, hoverT);
                    return html`<div class="tip-row">
                      <span class="tip-lbl"><span class="dot-chip" style="background:${l.color}"></span>${l.label}</span>
                      <span class="tip-val">${np ? `${np.v}${l.unit ? ` ${l.unit}` : ""}` : "—"}</span>
                    </div>`;
                  })}
                </div>`
              : nothing}
          </div>
          <div class="x-axis">
            ${[0, 0.25, 0.5, 0.75, 1].map((f) => html`<span>${this.fmtDateTime(minT + f * (maxT - minT))}</span>`)}
          </div>
        </div>
      </div>
    `;
  }

  private renderPeriodEnergyChart() {
    const bars = this.data?.bars ?? [];
    if (!bars.length) {
      return html`<div class="empty">Aucune donnée d'énergie enregistrée pour cette période.</div>`;
    }

    const totalWh = this.data?.total_wh ?? 0;
    const avgWh = totalWh / bars.length;
    const maxBarWh = Math.max(...bars.map((b) => b.wh), 1);

    const statsBlock = html`
      <div class="stats">
        <stat-card label="Total période" value=${fmtWh(totalWh)}></stat-card>
        <stat-card label="Moyenne" value=${fmtWh(avgWh)}></stat-card>
        <stat-card label="Maximum" value=${fmtWh(maxBarWh)}></stat-card>
      </div>
    `;

    if (this.chartStyle === "bar") {
      return html`
        ${statsBlock}
        <div class="bars-wrap">
          <div class="bars">
            ${bars.map((b) => {
              const pct = Math.max(2, Math.round((b.wh / maxBarWh) * 100));
              return html`
                <div class="bar-col" title="${b.key} : ${fmtWh(b.wh)}">
                  <div class="bar-val">${b.wh >= 1000 ? `${(b.wh / 1000).toFixed(1)}` : Math.round(b.wh)}</div>
                  <div class="bar-fill" style="height: ${pct}%"></div>
                  <div class="bar-lbl">${b.label}</div>
                </div>
              `;
            })}
          </div>
        </div>
      `;
    }

    // Mode Courbe (Wh) : une courbe par DS3 sélectionné, ou la courbe cumulée
    const byUID = this.data?.series_by_uid ?? {};
    const curveKeys = this.selectedUIDs.length > 0 ? this.selectedUIDs : ["flotte"];
    const allKeys = bars.map((b) => b.key);

    let maxY = 10;
    for (const ck of curveKeys) {
      const arr = ck === "flotte" ? bars : byUID[ck] ?? [];
      for (const item of arr) {
        if (item.wh > maxY) maxY = item.wh;
      }
    }

    const W = 800;
    const H = 230;
    const padT = 12;
    const padB = 12;
    const xOf = (idx: number) =>
      allKeys.length <= 1 ? W / 2 : (idx / (allKeys.length - 1)) * (W - 24) + 12;
    const yOf = (wh: number) => padT + (1 - wh / maxY) * (H - padT - padB);

    const hIdx = this.hoverBarIdx !== null && this.hoverBarIdx < allKeys.length ? this.hoverBarIdx : null;
    const hoverPct = hIdx !== null ? (allKeys.length <= 1 ? 50 : (hIdx / (allKeys.length - 1)) * 100) : 0;

    return html`
      ${statsBlock}
      <div class="legend">
        ${curveKeys.map((ck) => {
          const color = ck === "flotte" ? "#38bdf8" : this.colorForUID(ck);
          const label = ck === "flotte" ? "Flotte totale" : `DS3 ${this.shortUID(ck)}`;
          return html`<span class="legend-item">
            <span class="swatch" style="background:${color}"></span>
            <span>${label}</span>
          </span>`;
        })}
      </div>

      <div class="chart-shell">
        <div class="y-axis">
          <span>${fmtWh(maxY)}</span>
          <span>${fmtWh(maxY * 0.75)}</span>
          <span>${fmtWh(maxY * 0.5)}</span>
          <span>${fmtWh(maxY * 0.25)}</span>
          <span>0 Wh</span>
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(e: MouseEvent) => this.handleBarMove(e, allKeys.length)}
            @touchmove=${(e: TouchEvent) => this.handleBarMove(e, allKeys.length)}
            @mouseleave=${() => (this.hoverBarIdx = null)}
          >
            <svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
              ${[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const y = padT + f * (H - padT - padB);
                return svg`<line x1="0" y1=${y} x2=${W} y2=${y} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
              })}
              ${curveKeys.map((ck) => {
                const color = ck === "flotte" ? "#38bdf8" : this.colorForUID(ck);
                const arr = ck === "flotte" ? bars : byUID[ck] ?? [];
                const mapWh = new Map(arr.map((a) => [a.key, a.wh]));
                const pts = allKeys.map((k, idx) => ({
                  x: xOf(idx),
                  y: yOf(mapWh.get(k) ?? 0),
                }));
                const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
                return svg`
                  ${pts.length >= 2 ? svg`<polyline fill="none" stroke=${color} stroke-width="2.2" points=${poly} />` : nothing}
                  ${pts.map((p) => svg`<circle cx=${p.x} cy=${p.y} r="4" fill=${color} stroke="#0f172a" stroke-width="1.5" />`)}
                `;
              })}
              ${hIdx !== null
                ? svg`<line x1=${xOf(hIdx)} y1="0" x2=${xOf(hIdx)} y2=${H} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />`
                : nothing}
            </svg>

            ${hIdx !== null
              ? html`<div
                  class="grafana-tip"
                  style=${hoverPct > 62 ? `right: ${100 - hoverPct + 2}%` : `left: ${hoverPct + 2}%`}
                >
                  <div class="tip-time">${allKeys[hIdx]}</div>
                  ${curveKeys.map((ck) => {
                    const color = ck === "flotte" ? "#38bdf8" : this.colorForUID(ck);
                    const label = ck === "flotte" ? "Flotte" : this.shortUID(ck);
                    const arr = ck === "flotte" ? bars : byUID[ck] ?? [];
                    const found = arr.find((a) => a.key === allKeys[hIdx]);
                    return html`<div class="tip-row">
                      <span class="tip-lbl"><span class="dot-chip" style="background:${color}"></span>${label}</span>
                      <span class="tip-val">${fmtWh(found?.wh ?? 0)}</span>
                    </div>`;
                  })}
                </div>`
              : nothing}
          </div>
          <div class="x-axis">
            ${bars.map((b) => html`<span>${b.label}</span>`)}
          </div>
        </div>
      </div>
    `;
  }

  private renderQuickGuide() {
    if (!this.showGuide) return nothing;
    return html`
      <div class="panel">
        <h2>Comprendre les valeurs affichées</h2>
        <div class="guide-grid">
          <div class="guide-item">
            <strong>Puissance AC (W)</strong>
            <span>Puissance active injectée sur le réseau 230 V par l'onduleur (~96 % de P1 + P2).</span>
          </div>
          <div class="guide-item">
            <strong>Puissance P1 / P2 (W)</strong>
            <span>Production individuelle de chacun des deux panneaux solaires raccordés au DS3.</span>
          </div>
          <div class="guide-item">
            <strong>Tension DC P1 / P2 (V)</strong>
            <span>Tension continue régulée par le MPPT (26 V à 45 V en fonctionnement ; arrêt sous ~22 V).</span>
          </div>
          <div class="guide-item">
            <strong>Température (°C) &amp; Tension AC (V)</strong>
            <span>Température interne du boîtier DS3 (-10 à +65 °C) et tension réseau EDF (~230 V).</span>
          </div>
          <div class="guide-item">
            <strong>RSSI &amp; LQI (Signal ZigBee)</strong>
            <span>Qualité de la liaison radio sur canal 16 (0 à 255 ; stable au-dessus de 140).</span>
          </div>
        </div>
      </div>
    `;
  }

  private renderInverters() {
    const invs = this.data?.inverters ?? [];
    if (!invs.length) return nothing;
    const totalAll = invs.reduce((s, i) => s + i.total_wh, 0);

    return html`
      <div class="panel">
        <h2>Production cumulée par onduleur (cliquez pour ajouter/retirer du graphique)</h2>
        <table>
          <thead>
            <tr>
              <th>UID</th>
              <th>Modèle</th>
              <th>Détail panneaux</th>
              <th class="num">Total</th>
              <th class="num">Part</th>
            </tr>
          </thead>
          <tbody>
            ${invs.map((inv) => {
              const share = totalAll > 0 ? ((inv.total_wh / totalAll) * 100).toFixed(1) : "0.0";
              const isSel = this.selectedUIDs.includes(inv.uid);
              return html`
                <tr
                  class="row-click ${isSel ? "selected" : ""}"
                  @click=${() => this.toggleUID(inv.uid)}
                >
                  <td class="mono">
                    <span class="dot-chip" style="display:inline-block;margin-right:6px;background:${this.colorForUID(inv.uid)}"></span>
                    ${inv.uid}
                  </td>
                  <td>${inv.model || "DS3"}</td>
                  <td>${inv.channels.map((c) => `P${c.channel}: ${fmtWh(c.wh)}`).join(" · ")}</td>
                  <td class="num"><strong>${fmtWh(inv.total_wh)}</strong></td>
                  <td class="num">${share} %</td>
                </tr>
              `;
            })}
          </tbody>
        </table>
      </div>
    `;
  }

  render() {
    const months = this.data?.available_months?.length ? this.data.available_months : [this.ym];
    const years = this.data?.available_years?.length ? this.data.available_years : [this.year];
    const invs = this.data?.inverters ?? [];
    const customDetailUIDs =
      this.selectedUIDs.length > 0 ? this.selectedUIDs : invs.map((i) => i.uid);

    return html`
      <div class="panel">
        <div class="head">
          <h2>Historique de production</h2>
          <div class="head-actions">
            <button class="btn secondary" @click=${() => (this.showGuide = !this.showGuide)}>
              ${this.showGuide ? "Masquer infos" : "ⓘ Infos valeurs"}
            </button>
            <button class="btn secondary" @click=${this.exportCSV}>Exporter CSV</button>
          </div>
        </div>

        <div class="ds3-bar">
          <span class="ds3-title">Onduleurs :</span>
          <button
            class="ds3-chip ${this.selectedUIDs.length === 0 ? "active" : ""}"
            @click=${() => this.selectFleetOnly()}
          >Toute la flotte</button>
          <button
            class="ds3-chip ${invs.length > 0 && this.selectedUIDs.length === invs.length ? "active" : ""}"
            @click=${() => this.selectAllDS3()}
          >Comparer les ${invs.length} DS3</button>
          ${invs.map((inv) => {
            const active = this.selectedUIDs.includes(inv.uid);
            return html`<button
              class="ds3-chip ${active ? "active" : ""}"
              @click=${() => this.toggleUID(inv.uid)}
            >
              <span class="dot-chip" style="background:${this.colorForUID(inv.uid)}"></span>
              <span>${this.shortUID(inv.uid)}</span>
            </button>`;
          })}
        </div>

        <div class="tabs">
          <button class="tab ${this.tab === "day" ? "active" : ""}" @click=${() => this.selectTab("day")}>Jour (courbe)</button>
          <button class="tab ${this.tab === "month" ? "active" : ""}" @click=${() => this.selectTab("month")}>Mois</button>
          <button class="tab ${this.tab === "year" ? "active" : ""}" @click=${() => this.selectTab("year")}>Année</button>
          <button class="tab ${this.tab === "all" ? "active" : ""}" @click=${() => this.selectTab("all")}>Toutes années</button>
          <button class="tab ${this.tab === "custom" ? "active" : ""}" @click=${() => this.selectTab("custom")}>Période libre</button>
        </div>

        ${this.tab !== "day"
          ? html`<div class="filters">
              <div class="filters-left">
                ${this.tab === "month"
                  ? html`<div class="field">
                      <label for="h-ym">Mois</label>
                      <select
                        id="h-ym"
                        .value=${this.ym}
                        @change=${(e: Event) => {
                          this.ym = (e.target as HTMLSelectElement).value;
                          void this.load();
                        }}
                      >
                        ${months.map((m) => html`<option value=${m} ?selected=${m === this.ym}>${m}</option>`)}
                      </select>
                    </div>`
                  : nothing}

                ${this.tab === "year"
                  ? html`<div class="field">
                      <label for="h-yr">Année</label>
                      <select
                        id="h-yr"
                        .value=${this.year}
                        @change=${(e: Event) => {
                          this.year = (e.target as HTMLSelectElement).value;
                          void this.load();
                        }}
                      >
                        ${years.map((y) => html`<option value=${y} ?selected=${y === this.year}>${y}</option>`)}
                      </select>
                    </div>`
                  : nothing}

                ${this.tab === "custom"
                  ? html`
                      <div class="field">
                        <label for="h-from">Du</label>
                        <input
                          id="h-from"
                          type="date"
                          .value=${this.fromDate}
                          @change=${(e: Event) => (this.fromDate = (e.target as HTMLInputElement).value)}
                        />
                      </div>
                      <div class="field">
                        <label for="h-to">Au</label>
                        <input
                          id="h-to"
                          type="date"
                          .value=${this.toDate}
                          @change=${(e: Event) => (this.toDate = (e.target as HTMLInputElement).value)}
                        />
                      </div>
                      <button class="btn" @click=${() => void this.load()}>Afficher</button>
                    `
                  : nothing}
              </div>

              <div class="tabs" style="margin:0;">
                ${this.tab === "custom"
                  ? html`<button
                      class="tab ${this.chartStyle === "detail" ? "active" : ""}"
                      @click=${() => (this.chartStyle = "detail")}
                    >Courbe détaillée</button>`
                  : nothing}
                <button
                  class="tab ${this.chartStyle === "line" ? "active" : ""}"
                  @click=${() => (this.chartStyle = "line")}
                >Courbe énergie (Wh)</button>
                <button
                  class="tab ${this.chartStyle === "bar" ? "active" : ""}"
                  @click=${() => (this.chartStyle = "bar")}
                >Barres (Wh)</button>
              </div>
            </div>`
          : nothing}

        ${this.error ? html`<div class="err">⚠ ${this.error}</div>` : nothing}
        ${this.loading ? html`<div class="empty">Chargement…</div>` : nothing}

        ${!this.loading && this.tab === "day" && this.selectedUIDs.length === 0
          ? html`
              <div class="stats">
                <stat-card label="Aujourd'hui" value=${fmtWh(this.fleet?.today_wh ?? 0)}></stat-card>
                <stat-card label="Ce mois" value=${fmtWh(this.fleet?.month_wh ?? 0)}></stat-card>
                <stat-card label="Cette année" value=${fmtWh(this.fleet?.year_wh ?? 0)}></stat-card>
              </div>
              ${this.renderFleetDayChart()}
            `
          : nothing}

        ${!this.loading && this.tab === "day" && this.selectedUIDs.length > 0
          ? this.renderMultiInverterDetailChart(this.selectedUIDs)
          : nothing}

        ${!this.loading && this.tab === "custom" && this.chartStyle === "detail"
          ? this.renderMultiInverterDetailChart(customDetailUIDs)
          : nothing}

        ${!this.loading && this.tab !== "day" && !(this.tab === "custom" && this.chartStyle === "detail")
          ? this.renderPeriodEnergyChart()
          : nothing}
      </div>

      ${this.renderQuickGuide()}
      ${this.renderInverters()}
    `;
  }
}

customElements.define("history-view", HistoryView);
