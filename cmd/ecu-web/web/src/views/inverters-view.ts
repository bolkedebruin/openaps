import { LitElement, html, css, nothing } from "lit";
import { api, pairingActive, type Fleet, type PairingStatus } from "../api.ts";
import { fmtW, fmtV, fmtHz, fmtPct, fmtTempC } from "../format.ts";
import "../components/cap-input.ts";
import "../components/pairing-scan-panel.ts";
import "../components/pairing-progress-drawer.ts";
import "../components/password-confirm-dialog.ts";

/**
 * <inverters-view .fleet=${} .names=${}> — the Inverters screen. It renders
 * the dense per-inverter table (editable label, encryption badge, per-row
 * Replace button) and owns the commissioning controls: a scan/add panel, a
 * fleet re-key action (broadcast, confirm-gated), and a progress drawer that
 * polls GET /api/pairing/status (~1s) while an op is active.
 *
 * The label edit dispatches a bubbling "rename" event ({uid, name}) the shell
 * persists; everything pairing-related is handled inside this view.
 */
export class InvertersView extends LitElement {
  static properties = {
    fleet: { attribute: false },
    names: { attribute: false },
    // pairing UI state
    status: { state: true },
    drawerOpen: { state: true },
    busy: { state: true },
    aborting: { state: true },
    notice: { state: true },
    // privileged-action dialog state: which kind is open ("" = none) and the
    // last action error to surface inside the dialog.
    privilegedDialog: { state: true },
    privilegedError: { state: true },
    // removeUid is the inverter the remove dialog targets ("" when the open
    // dialog is not a remove).
    removeUid: { state: true },
    // legBusy disables the grid-leg buttons while a set is in flight.
    legBusy: { state: true },
  };
  declare fleet: Fleet | null;
  declare names: Record<string, string>;
  declare status: PairingStatus | null;
  declare drawerOpen: boolean;
  declare busy: boolean;
  declare aborting: boolean;
  declare notice: string;
  declare privilegedDialog: "" | "rekey" | "channel" | "remove";
  declare privilegedError: string;
  declare removeUid: string;
  declare legBusy: boolean;

  private pollTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    super();
    this.fleet = null;
    this.names = {};
    this.status = null;
    this.drawerOpen = false;
    this.busy = false;
    this.aborting = false;
    this.notice = "";
    this.privilegedDialog = "";
    this.privilegedError = "";
    this.removeUid = "";
    this.legBusy = false;
  }

  // setLeg assigns a single-phase inverter's grid leg (1/2/3). Optimistic:
  // the next fleet poll confirms. Errors (e.g. inv-driver rejecting a
  // three-phase inverter) surface in the shared notice line.
  private async setLeg(uid: string, leg: number) {
    const inv = this.fleet?.inverters.find((i) => i.uid === uid);
    if (!inv || inv.phase === leg || this.legBusy) return;
    this.legBusy = true;
    try {
      await api.setInverterPhase(uid, leg);
      inv.phase = leg;
      this.notice = "";
    } catch (err) {
      this.notice = `Grid leg: ${String((err as Error).message || err)}`;
    } finally {
      this.legBusy = false;
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    // One status fetch on entry so a drawer re-opens if an op is already
    // running (e.g. started in another tab).
    void this.fetchStatus();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopPoll();
  }

  private rename(uid: string, e: Event) {
    const name = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent("rename", { detail: { uid, name }, bubbles: true, composed: true }));
  }

  // encBadge renders the per-inverter encryption indicator. encrypted===true
  // → AES lock; ===false → plaintext warning; undefined → neutral "unknown"
  // (the field isn't yet surfaced on the snapshot for all units).
  private encBadge(enc: boolean | undefined) {
    if (enc === true) {
      return html`<span class="enc enc-ok" title="AES-encrypted link">🔒 AES</span>`;
    }
    if (enc === false) {
      return html`<span class="enc enc-warn" title="Plaintext link — misconfigured or foreign unit">⚠ plaintext</span>`;
    }
    return html`<span class="enc enc-unknown" title="Encryption state unknown">—</span>`;
  }

  // --- pairing orchestration ---

  private async fetchStatus(): Promise<void> {
    try {
      const r = await api.pairingStatus();
      this.status = r.status ?? null;
      if (pairingActive(this.status)) {
        this.drawerOpen = true;
        this.startPoll();
      } else {
        this.stopPoll();
      }
    } catch {
      /* leave prior status */
    }
  }

  private startPoll() {
    if (this.pollTimer) return;
    this.pollTimer = setInterval(() => void this.fetchStatus(), 1000);
  }

  private stopPoll() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    this.pollTimer = null;
  }

  // applyResp adopts the status from a start/abort response and opens the
  // drawer + poll loop when an op is now active.
  private applyResp(status: PairingStatus | null | undefined) {
    this.status = status ?? null;
    this.drawerOpen = true;
    if (pairingActive(this.status)) this.startPoll();
  }

  private onScan = async (e: Event) => {
    const { slow } = (e as CustomEvent<{ slow: boolean }>).detail;
    if (slow && !confirm(
      "Slow scan sweeps ZigBee channels 11–26 on PAN 0xFFFF and pauses fleet " +
      "telemetry for ~30 seconds. Continue?")) return;
    this.busy = true;
    this.notice = "";
    try {
      const r = await api.pairingScan({ slow });
      if (!r.ok) throw new Error(r.error || "scan rejected");
      this.applyResp(r.status);
    } catch (err) {
      this.notice = String((err as Error).message || err);
    } finally {
      this.busy = false;
    }
  };

  private onAdd = async (e: Event) => {
    const { serial } = (e as CustomEvent<{ serial: string }>).detail;
    this.busy = true;
    this.notice = "";
    try {
      const r = await api.pairingAdd(serial);
      if (!r.ok) throw new Error(r.error || "add rejected");
      this.applyResp(r.status);
    } catch (err) {
      this.notice = String((err as Error).message || err);
    } finally {
      this.busy = false;
    }
  };

  private onReplace = async (uid: string) => {
    const newSerial = prompt(
      `Replace inverter ${uid}.\n\nEnter the replacement's 12-digit serial, ` +
      `or leave blank to scan for it. The new unit inherits this one's grid ` +
      `profile, power cap and array slot.`,
    );
    if (newSerial === null) return; // cancelled
    const serial = newSerial.replace(/\D/g, "");
    if (serial !== "" && serial.length !== 12) {
      this.notice = "Replacement serial must be 12 digits (or blank to scan).";
      return;
    }
    this.busy = true;
    this.notice = "";
    try {
      const r = await api.pairingReplace(uid, serial);
      if (!r.ok) throw new Error(r.error || "replace rejected");
      this.applyResp(r.status);
    } catch (err) {
      this.notice = String((err as Error).message || err);
    } finally {
      this.busy = false;
    }
  };

  // onRekey / onChangeChannel open an inline password-confirm dialog that
  // collects the new value + the operator's password in one place. The dialog
  // verifies the password (api.verifyPassword) before invoking the privileged
  // action, so we never surface a 403 "step-up required" detour to Settings.
  private onRekey = () => {
    this.notice = "";
    this.privilegedError = "";
    this.privilegedDialog = "rekey";
  };

  private onChangeChannel = () => {
    this.notice = "";
    this.privilegedError = "";
    this.privilegedDialog = "channel";
  };

  // onRemove opens the confirm-only password dialog for taking one inverter out
  // of the fleet. The same dialog re-key/SSH-key changes use; the operator's
  // password is verified inline before the step-up-gated remove dispatch.
  private onRemove = (uid: string) => {
    this.notice = "";
    this.privilegedError = "";
    this.removeUid = uid;
    this.privilegedDialog = "remove";
  };

  private onPrivilegedCancel = () => {
    if (this.busy) return;
    this.privilegedDialog = "";
    this.privilegedError = "";
    this.removeUid = "";
  };

  private onPrivilegedConfirm = async (e: Event) => {
    const kind = this.privilegedDialog;
    if (!kind) return;
    const { value, force } = (e as CustomEvent<{ value: string; force?: boolean }>).detail;
    this.busy = true;
    this.privilegedError = "";
    this.notice = "";
    try {
      let r;
      if (kind === "rekey") {
        r = await api.pairingRekey(value, 0);
      } else if (kind === "channel") {
        r = await api.pairingChangeChannel(Number(value));
      } else {
        r = await api.pairingRemove(this.removeUid, force ?? false);
      }
      if (!r.ok) {
        const msg = r.error || (
          kind === "rekey" ? "re-key rejected"
          : kind === "channel" ? "channel change rejected"
          : "remove rejected");
        throw new Error(msg);
      }
      // success: close the dialog and open the progress drawer. The remove
      // outcome (evict success/fail + any reappearance warning) surfaces through
      // the polled status that the progress drawer renders.
      this.privilegedDialog = "";
      this.privilegedError = "";
      this.removeUid = "";
      this.applyResp(r.status);
    } catch (err) {
      // Render the action error INSIDE the still-open dialog so the operator
      // can correct the value (or password) and retry without losing context.
      this.privilegedError = String((err as Error).message || err);
    } finally {
      this.busy = false;
    }
  };

  private onAbort = async () => {
    this.aborting = true;
    try {
      const r = await api.pairingAbort();
      this.status = r.status ?? this.status;
    } catch (err) {
      this.notice = String((err as Error).message || err);
    } finally {
      this.aborting = false;
      void this.fetchStatus();
    }
  };

  private onCloseDrawer = () => {
    if (pairingActive(this.status)) return; // can't dismiss a running op
    this.drawerOpen = false;
  };

  static styles = css`
    :host { display: block; }
    .controls {
      display: flex; align-items: flex-start; justify-content: space-between;
      gap: 16px; flex-wrap: wrap; margin-bottom: 20px;
    }
    .rekey {
      display: flex; flex-direction: column; gap: 6px; align-items: flex-end;
    }
    button.rekey-btn {
      background: transparent; border: 1px solid var(--err); color: var(--err);
      border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer;
      white-space: nowrap;
    }
    button.rekey-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--err) 12%, transparent); }
    button.rekey-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .rekey .hint { font-size: 11px; color: var(--muted); max-width: 220px; text-align: right; }
    .notice {
      color: var(--err); font-size: 13px; margin-bottom: 16px;
      border: 1px solid color-mix(in srgb, var(--err) 40%, transparent);
      border-radius: 8px; padding: 8px 10px;
    }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; }
    td { color: var(--text); }
    .uid { font-family: var(--mono); color: var(--muted); font-size: 11px; }
    .name-in {
      background: transparent;
      border: 1px solid transparent;
      border-radius: 6px;
      color: var(--text);
      font: inherit;
      padding: 3px 6px;
      width: 150px;
    }
    .name-in:hover { border-color: var(--border); }
    .name-in:focus { outline: none; border-color: var(--accent); background: var(--bar-bg); }
    .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 6px; }
    .dot.on { background: var(--ok); }
    .dot.off { background: var(--muted); }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .capcell { white-space: nowrap; }
    .fw { font-variant-numeric: tabular-nums; color: var(--muted); }
    .fault { color: var(--err); }
    .empty { color: var(--muted); padding: 32px; text-align: center; }
    .enc { font-size: 11px; white-space: nowrap; }
    .enc-ok { color: var(--ok); }
    .enc-warn { color: var(--err); }
    .enc-unknown { color: var(--muted); }
    .legbtns { display: inline-flex; gap: 3px; white-space: nowrap; }
    .legbtn {
      background: var(--bar-bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 5px;
      padding: 2px 7px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }
    .legbtn.sel {
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      color: var(--accent);
      border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    }
    .legbtn:disabled { opacity: 0.5; cursor: default; }
    .three { color: var(--muted); font-size: 11px; white-space: nowrap; }
    button.replace {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    button.replace:hover { color: var(--text); border-color: var(--muted); }
    td.actions { white-space: nowrap; }
    td.actions button + button { margin-left: 6px; }
    button.remove {
      background: transparent;
      border: 1px solid var(--err);
      color: var(--err);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    button.remove:hover:not(:disabled) { background: color-mix(in srgb, var(--err) 12%, transparent); }
    button.remove:disabled { opacity: 0.45; cursor: not-allowed; }
  `;

  private renderTable() {
    const f = this.fleet;
    if (!f || f.inverters.length === 0) {
      return html`<div class="empty">No inverters discovered yet.</div>`;
    }
    return html`
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inverter ID</th><th>Name</th><th>Model</th><th>Firmware</th><th>Status</th>
              <th>Encryption</th>
              <th class="num">Output</th><th class="num">Load</th><th>Output cap</th>
              <th class="num">Temp</th><th class="num">Grid</th><th class="num">Freq</th>
              <th>Grid leg</th>
              <th class="num">Panels</th><th class="num">Faults</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${f.inverters.map((inv) => {
              const nFaults = inv.faults ? Object.values(inv.faults).filter(Boolean).length : 0;
              return html`<tr>
                <td class="uid">${inv.uid}</td>
                <td>
                  <input
                    class="name-in"
                    .value=${this.names?.[inv.uid] ?? ""}
                    placeholder="add a name"
                    @change=${(e: Event) => this.rename(inv.uid, e)}
                  />
                </td>
                <td>${inv.model || "—"}</td>
                <td class="fw">${inv.sw_version || "—"}</td>
                <td>
                  <span class="dot ${inv.online ? "on" : "off"}"></span>${inv.online ? "online" : "offline"}
                </td>
                <td>${this.encBadge(inv.encrypted)}</td>
                <td class="num">${fmtW(inv.active_power_w)} / ${fmtW(inv.nameplate_w)}</td>
                <td class="num">${fmtPct(inv.load_pct)}</td>
                <td class="capcell"><cap-input .inverter=${inv}></cap-input></td>
                <td class="num temp">${fmtTempC(inv.temperature_c)}</td>
                <td class="num">${fmtV(inv.grid_v)}</td>
                <td class="num">${fmtHz(inv.freq_hz)}</td>
                <td>
                  ${inv.three_phase
                    ? html`<span class="three">3-phase</span>`
                    : html`<span class="legbtns">
                        ${[1, 2, 3].map(
                          (l) => html`<button
                            class="legbtn ${inv.phase === l ? "sel" : ""}"
                            ?disabled=${this.legBusy}
                            title="Assign this inverter to grid leg L${l}"
                            @click=${() => this.setLeg(inv.uid, l)}
                          >
                            L${l}
                          </button>`,
                        )}
                      </span>`}
                </td>
                <td class="num">${inv.panels?.length ?? 0}</td>
                <td class="num ${nFaults ? "fault" : ""}">${nFaults || "—"}</td>
                <td class="actions">
                  <button class="replace" title="Replace this inverter with a new unit"
                    ?disabled=${this.busy}
                    @click=${() => this.onReplace(inv.uid)}>Replace</button>
                  <button class="remove" title="Remove this inverter from the fleet"
                    ?disabled=${this.busy}
                    @click=${() => this.onRemove(inv.uid)}>Remove</button>
                </td>
              </tr>`;
            })}
          </tbody>
        </table>
      </div>
    `;
  }

  render() {
    return html`
      <div class="controls">
        <pairing-scan-panel
          .busy=${this.busy}
          @scan=${this.onScan}
          @add=${this.onAdd}
        ></pairing-scan-panel>
        <div class="rekey">
          <button class="rekey-btn" ?disabled=${this.busy} @click=${this.onRekey}>Fleet re-key…</button>
          <span class="hint">Broadcasts a new PAN to the whole fleet. Confirmation required.</span>
          <button class="rekey-btn" ?disabled=${this.busy} @click=${this.onChangeChannel}>Change ZigBee channel…</button>
          <span class="hint">Migrates the whole fleet to a new RF channel. Confirmation required.</span>
        </div>
      </div>

      ${this.notice ? html`<div class="notice" role="alert">${this.notice}</div>` : nothing}

      ${this.renderTable()}

      <pairing-progress-drawer
        .open=${this.drawerOpen}
        .status=${this.status}
        .aborting=${this.aborting}
        @abort=${this.onAbort}
        @close=${this.onCloseDrawer}
      ></pairing-progress-drawer>

      ${this.privilegedDialog
        ? html`<password-confirm-dialog
            .kind=${this.privilegedDialog}
            .subject=${this.removeUid}
            .busy=${this.busy}
            .actionError=${this.privilegedError}
            @confirm=${this.onPrivilegedConfirm}
            @cancel=${this.onPrivilegedCancel}
          ></password-confirm-dialog>`
        : nothing}
    `;
  }
}

customElements.define("inverters-view", InvertersView);
