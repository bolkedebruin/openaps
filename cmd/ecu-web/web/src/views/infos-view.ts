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
        <h2>Guide des mesures électriques, thermiques et radio (APsystems DS3)</h2>
        <table>
          <thead>
            <tr>
              <th>Mesure</th>
              <th>Plage normale</th>
              <th>Signification &amp; diagnostic</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Puissance AC (W)</td>
              <td>0 – 880 W</td>
              <td>Puissance active injectée sur le réseau 230 V par le micro-onduleur. Légèrement inférieure à P1 + P2 (~96 % de rendement).</td>
            </tr>
            <tr>
              <td class="mono">Puissance P1 / P2 (W)</td>
              <td>0 – 450 W / entrée</td>
              <td>Production instantanée de chacun des deux panneaux solaires connectés au DS3. Permet d'isoler un panneau ombragé ou défectueux.</td>
            </tr>
            <tr>
              <td class="mono">Tension DC P1 / P2 (V)</td>
              <td>26 – 45 V DC</td>
              <td>Tension aux bornes de chaque panneau régulée par le MPPT. En dessous de 22 V, le micro-onduleur ne démarre pas.</td>
            </tr>
            <tr>
              <td class="mono">Courant DC P1 / P2 (A)</td>
              <td>0 – 18 A</td>
              <td>Intensité continue délivrée par chaque panneau solaire (directement proportionnelle à l'ensoleillement).</td>
            </tr>
            <tr>
              <td class="mono">Tension AC (V)</td>
              <td>207 – 253 V AC</td>
              <td>Tension du réseau électrique domestique mesurée au point d'injection du DS3. Au-delà de 253 V, l'onduleur découple par sécurité.</td>
            </tr>
            <tr>
              <td class="mono">Tension Bus (V)</td>
              <td>370 – 410 V DC</td>
              <td>Tension du bus capacitif interne du DS3 qui convertit le continu des panneaux en sinusoïde 230 V.</td>
            </tr>
            <tr>
              <td class="mono">Température (°C)</td>
              <td>-10 à +65 °C</td>
              <td>Température interne du micro-onduleur sous les panneaux. Au-delà de 75 °C, le DS3 réduit automatiquement sa puissance (derating).</td>
            </tr>
            <tr>
              <td class="mono">Fréquence (Hz)</td>
              <td>49,8 – 50,2 Hz</td>
              <td>Fréquence du réseau électrique européen.</td>
            </tr>
            <tr>
              <td class="mono">RSSI / LQI</td>
              <td>140 – 255 (bon)</td>
              <td>Force (RSSI) et qualité (LQI) du signal radio ZigBee (canal 16) entre le DS3 et l'ECU-C. En dessous de 90, des décrochages <em>offline</em> peuvent survenir.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="panel">
        <h2>Fonctions avancées de l'ECU-C OpenAPS</h2>
        <table>
          <thead>
            <tr>
              <th>Fonction</th>
              <th>Rôle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Zéro Export / Limite</td>
              <td>Mesure en temps réel la puissance réseau via les pinces CT (<code>grid_w</code>) et ajuste dynamiquement le plafond de puissance des DS3 pour éviter ou limiter l'injection vers le réseau.</td>
            </tr>
            <tr>
              <td class="mono">SunSpec Modbus (:502)</td>
              <td>Expose les registres standard SunSpec sur TCP port 502 pour l'intégration directe avec Home Assistant ou un gestionnaire d'énergie local.</td>
            </tr>
            <tr>
              <td class="mono">Polling ZigBee</td>
              <td>Cadence d'interrogation radio des onduleurs réglable dans <strong>Settings</strong> (15 s par défaut).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
}

customElements.define("infos-view", InfosView);
