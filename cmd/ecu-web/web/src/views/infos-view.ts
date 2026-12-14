import { LitElement, html, css } from "lit";

export class InfosView extends LitElement {
  static styles = css`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 18px;
      margin-bottom: 16px;
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
    .mono { font-family: var(--mono); font-size: 12px; color: var(--accent); white-space: nowrap; }
  `;

  render() {
    return html`
      <div class="panel">
        <h2>Electrical, Thermal &amp; Radio Reference Guide (APsystems DS3)</h2>
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Normal Range</th>
              <th>Meaning &amp; Diagnostics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">AC Power (W)</td>
              <td>0 – 880 W</td>
              <td>Active power fed into the 230 V grid by the microinverter. Slightly lower than P1 + P2 (~96% conversion efficiency).</td>
            </tr>
            <tr>
              <td class="mono">P1 / P2 Power (W)</td>
              <td>0 – 450 W / input</td>
              <td>Instantaneous DC power from each of the two solar modules connected to the DS3. Useful for spotting a shaded or failing panel.</td>
            </tr>
            <tr>
              <td class="mono">P1 / P2 DC Voltage (V)</td>
              <td>26 – 45 V DC</td>
              <td>MPPT-regulated voltage at each module input. Below 22 V, the microinverter will not start up.</td>
            </tr>
            <tr>
              <td class="mono">P1 / P2 DC Current (A)</td>
              <td>0 – 18 A</td>
              <td>Direct current delivered by each solar module (roughly proportional to solar irradiance).</td>
            </tr>
            <tr>
              <td class="mono">AC Voltage (V)</td>
              <td>207 – 253 V AC</td>
              <td>Grid voltage measured at the DS3 injection point. Above 253 V, the inverter disconnects for overvoltage protection.</td>
            </tr>
            <tr>
              <td class="mono">Bus Voltage (V)</td>
              <td>370 – 410 V DC</td>
              <td>Internal DC capacitor bus voltage converting panel DC into the 230 V AC sine wave.</td>
            </tr>
            <tr>
              <td class="mono">Temperature (°C)</td>
              <td>-10 to +65 °C</td>
              <td>Internal microinverter temperature beneath the modules. Above 75 °C, the DS3 automatically throttles output (thermal derating).</td>
            </tr>
            <tr>
              <td class="mono">Frequency (Hz)</td>
              <td>49.8 – 50.2 Hz</td>
              <td>European mains grid frequency.</td>
            </tr>
            <tr>
              <td class="mono">RSSI / LQI</td>
              <td>140 – 255 (good)</td>
              <td>ZigBee radio signal strength (RSSI) and link quality (LQI) between the DS3 and ECU-C. Below 90, intermittent <em>offline</em> drops can occur.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="panel">
        <h2>ECU-C OpenAPS Core Capabilities</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Zero Export / Limit</td>
              <td>Monitors live grid power via CT clamps (<code>grid_w</code>) and dynamically adjusts the DS3 output cap to prevent or limit grid export.</td>
            </tr>
            <tr>
              <td class="mono">SunSpec Modbus (:502)</td>
              <td>Exposes standard SunSpec registers over TCP port 502 for direct integration with Home Assistant or a local energy manager.</td>
            </tr>
            <tr>
              <td class="mono">ZigBee Polling</td>
              <td>Radio telemetry poll cadence across paired inverters (1 s by default in <code>inv-driver</code>).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
}

customElements.define("infos-view", InfosView);
