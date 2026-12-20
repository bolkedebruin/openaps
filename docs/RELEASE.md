# OpenAPS v1.1.34

Rates DS3-L and DS3-H inverters correctly, and reports the inverter temperature.

## Added

- **Inverter temperature for DS3, QS2 and QT2** (#36, #43). The web
  console shows it on the dashboard cards and in the inverters table.
  SunSpec reports it as the cabinet temperature (`TmpCab`), per inverter
  and as the fleet maximum. Inverters that report no temperature, such as
  the QS1A, show a dash and do not count towards the maximum.

## Changed

- **DS3-L and DS3-H inverters get their own rating and name** (#44). They
  can report the same model code as a DS3 and were then rated at 880 W.
  The serial number now decides: 703 is a DS3-L (730 W), 704 a DS3
  (880 W) and 705 a DS3-H (960 W). Serials starting with 702 and 707 are
  rated at 640 W and 800 W and keep the DS3 name. The load percentage,
  the fleet capacity and the SunSpec ratings follow. A SunSpec power
  limit (`WMaxLimPct`) is a percentage of the rating, so the same
  percentage now gives a lower limit in watts on a DS3-L.

## Fixed

- **Services start after a reboot even when an old PID file is left
  behind** (#41). An init script could take an unrelated process for its
  own service and not start it.

# OpenAPS v1.1.33

Fixes QS2 identification and SunSpec per-panel values, and steadies telemetry polling on larger fleets.

## Changed

- **SunSpec Model 160 reports measured panel DC voltage and current**
  (#22). It used to report values derived from the AC side. The scale
  factors change with it: `DCA_SF` is now −2 (0.01 A) and `DCV_SF` −1
  (0.1 V). Clients that read the scale factors, such as Home Assistant's
  SunSpec integration, pick this up on their own. A client with
  hard-coded scales must be updated.
- **DS3 inverters report their DC bus voltage.** The web console shows it
  as it already did for QS1A.

## Fixed

- **QS2 inverters are identified as QS2** (#22), also after a restart,
  and all four PV inputs appear in SunSpec Model 160, per inverter and in
  the ECU total. Model 160 keeps its layout while inverters are offline,
  and unavailable measurements read as "not available" instead of 0.
- **Fewer missed telemetry replies on larger fleets** (#35). The poller
  keeps its gap between queries across the end of one round and the
  start of the next. ecu-zb also keeps at least 50 ms between frames it
  sends to the ZigBee modem, whichever component sends them. Queries sent
  closer together were often not answered. A round that takes longer
  than the poll interval is no longer logged as a warning.
- **inv-driver starts even when its inverter model cache cannot be
  read.** Models are then learned again from the inverters' info replies.

# OpenAPS v1.1.32

Closes the remaining ways a damaged radio frame could add a phantom inverter, and makes adding an inverter bound to another ECU work across channels.

## Fixed

- **Phantom inverters with a letter in the serial number can be removed,
  and no new ones appear** (#23). A damaged frame could carry a serial
  such as `7030a0056284`, and inv-driver stored it as a new, offline
  inverter. Removing it then failed with `is not 12 decimal digits`, even
  with "just delete it". Inverter serials are always 12 decimal digits, so
  inv-driver now drops frames with any other serial. The "mistyped /
  never-live entry" delete now removes an existing phantom.
- **Corrupted DS3 telemetry is rejected.** DS3, DS3-H and DS3-L telemetry
  carries a checksum that the stock firmware checks and OpenAPS did not.
  inv-driver now checks it, so a damaged frame is logged as a decode
  failure instead of being stored as a power or energy spike. QS1A
  telemetry carries no checksum. QS2 telemetry stays unchecked until its
  checksum is confirmed.
- **A frame cannot add a second inverter on a short address already in
  use.** No checksum protects the serial number in a frame. A frame that
  would add a new inverter on the short address of a known inverter is
  ignored and logged. A genuinely new unit whose address is still held by
  an old entry is accepted once that entry is removed.
- **Adding an inverter that is still bound to another ECU now works when
  it is on another channel** (#5). The add first tries the channel where
  the last scan heard the unit, then the ECU's own channel, and only then
  sweeps all channels. It moves the unit from wherever it answers, and the
  rest of the fleet stays on its channel. After the move, the add asks for
  the unit's address up to six times, because a moved unit does not
  always answer at once.
- **A discovery scan lists every inverter that answers.** Replies that
  arrived together could hide all but the first unit.
- **Pairing errors name the right culprit.** An inverter that does not
  answer is now reported as inverter silence, not as a modem fault. An
  unreachable radio is reported as such, not as inverters that failed to
  verify.
- **The web console shows ecu-zb under its own name and version** (#16).
  The ECU & Clients card listed it as `apsystems-stock-zb` with version
  `0.1.0`, which looked as if the stock ZigBee software was still running.

## Upgrading

`opkg update && opkg install openaps-inv-driver openaps-ecu-zb openaps-ecu-web`.
No configuration changes. ecu-zb restarts during the upgrade, so telemetry
pauses for a few seconds.

# OpenAPS v1.1.31

Restores an inverter's output cap automatically if the inverter loses it.

## Fixed

- **An inverter that drops its output cap now gets it back.** An inverter
  normally keeps the cap you set, even overnight. One QS1A was seen
  resetting its stored settings at sunrise, which left its cap at about
  0 W, so it produced almost nothing until the cap was set again by hand.
  inv-driver now remembers the cap each inverter should hold, whether set
  per inverter or for the whole array. When the inverter reports a cap that
  differs by more than 2 W, inv-driver sends the cap again (at most once
  every 10 minutes per inverter) and logs a `power_cap_reasserted` event.
  On first start after the upgrade, each inverter's current cap is kept as
  the one to hold.

## Upgrading

`opkg update && opkg install openaps-inv-driver`. No configuration changes.

# OpenAPS v1.1.30

Stops damaged radio frames from adding phantom inverters, and makes removing an inverter take effect everywhere at once.

## Fixed

- **A damaged radio frame can no longer add a phantom inverter.** A
  corrupted frame could be mistaken for a pairing reply and added as a new
  inverter. It had a garbage address and a serial number one digit off a
  real unit. inv-driver then queried it several times a second, and ecu-zb
  logged an error for each query. Pairing replies now only update an
  inverter that is already known, and only when the serial inside the
  reply matches the sender. New inverters are still added by pairing as
  before.
- **Removing an inverter now takes effect in the web console and over
  SunSpec straight away.** The removal deleted the inverter from the
  inventory, but the web console and the SunSpec server kept showing it
  until they restarted, so it looked as if the removal did nothing.
  inv-driver now announces each removal, and both services drop the
  inverter immediately. This also covers replacing a dead unit.

## Upgrading

`opkg update && opkg install openaps-inv-driver openaps-ecu-web openaps-ecu-sunspec`.
Upgrade all three together: inv-driver announces removals with a new
message that the older web console and SunSpec server ignore. No
configuration changes.

# OpenAPS v1.1.29

Fixes a second fault in ecu-zb that stopped all telemetry, this time after several weeks of uptime.

## Fixed

- **ecu-zb no longer stalls when nothing reads its virtual serial port.**
  ecu-zb copies every modem byte to a pseudo-terminal for local readers. On
  an ECU where nothing reads that terminal, its buffer slowly fills. ecu-zb
  was meant to drop bytes once the buffer was full, but the write waited for
  free space instead, and the space never came. The modem reader stopped,
  so no telemetry reached the ECU and power read as 0 W, while the
  inverters kept producing. The radio watchdog then saw no replies and
  reset a healthy radio. ecu-zb now drops the bytes for the terminal and
  keeps reading the modem. A warning appears in `ecu-zb.log` when bytes
  are dropped.

## Upgrading

`opkg update && opkg install openaps-ecu-zb`. The package restarts ecu-zb.
No configuration changes.

# OpenAPS v1.1.28

Fixes a fault in ecu-zb that stopped all telemetry after a modem tty hangup, and stops the radio watchdog from resetting a healthy radio.

## Fixed

- **ecu-zb recovers from a modem tty hangup instead of running deaf.** A
  hung-up tty returns EOF on every later read. ecu-zb treated that EOF as a
  clean end of its modem reader and kept running write-only. It still sent
  polls, but it never read a reply again, and it logged nothing. The
  inverters kept producing and the radio kept answering, but no telemetry
  reached the ECU until a restart. ecu-zb now reopens the modem port on a
  hangup and continues. If the fresh port hangs up five times without one
  successful read, ecu-zb exits with an error instead.
- **The radio watchdog no longer resets a healthy radio every four minutes.**
  The watchdog reads its probe replies through the same modem reader. The
  hangup above therefore made every probe look like a wedged radio, and the
  watchdog hardware-reset the radio every four minutes. Each reset removed
  the network that the inverters joined. The watchdog now doubles its
  cooldown after each failed recovery, up to one hour. It clears the streak
  as soon as the radio answers.
- **ecu-zb restarts after a fatal error.** The init script started ecu-zb
  once, and nothing restarted it. Any exit left the radio unattended until
  the next reboot. `S53-ecu-zb` now runs ecu-zb under a supervisor loop that
  restarts it after 10 s. `status` reports the supervisor and the binary
  separately.

## Upgrading

`opkg update && opkg install openaps-ecu-zb`. The package restarts ecu-zb
under the new supervisor. No configuration changes.

# OpenAPS v1.1.27

Fixes the clock still getting stuck at the year 2000 after a reboot.

## Fixed

- **The clock daemon now runs after the boot-time RTC read, so its correction
  sticks.** On these RTC-less ECUs the hardware clock sits permanently at the
  year 2000 and cannot be written. The default runlevel runs `hwclock --hctosys`
  (`rc5.d/S20hwclock.sh`), which reads that dead RTC and reset the system clock
  back to 2000 — and it ran *after* the clock daemon, which lived in `rcS.d`
  (the whole of which runs before the runlevel). So every boot the RTC read
  clobbered the pre-set and `ntpd` could never step the ~26-year gap. The daemon
  now installs at `/etc/rc5.d/S99-ntpdate`, after that `hwclock` read, so the
  correct time is set last and persists.
- **`ntpd` now stays running after it corrects the clock.** busybox `ntpd` exits
  right after stepping a large offset, so at boot it set the time then died,
  leaving the clock undisciplined. It now runs under a supervisor that restarts
  it; the next instance sees the corrected clock, does not step, and stays up.

## Upgrading

`opkg update && opkg install openaps-busybox`. No configuration changes.

# OpenAPS v1.1.26

Fixes the ECU clock staying stuck at the year 2000 on some cold boots.

## Fixed

- **The boot-time clock pre-set no longer re-pins a stuck clock to 2000.** On an
  RTC-less ECU the boot script baselines the clock from the last-good
  `/etc/timestamp` before starting `ntpd`, because `ntpd` cannot step a
  decade-wide offset. If a box had shut down while still stuck at 2000, that
  timestamp itself carried the year 2000, so the pre-set re-applied 2000 every
  boot and `ntpd` could never catch up. The pre-set now ignores a pre-2020
  timestamp and falls back to a recent floor, so `ntpd` always has a small
  offset to step.

## Upgrading

`opkg update && opkg install openaps-busybox`. No configuration changes.

# OpenAPS v1.1.25

Fixes the ECU clock never being set on newer stock firmware.

## Fixed

- **Time sync now works regardless of the stock firmware's OpenSSL version.**
  The clock client was the Debian `ntpdate` binary, dynamically linked against
  OpenSSL 1.0.0 (`libcrypto.so.1.0.0`). On firmware that ships OpenSSL 1.1 that
  library is gone, so `ntpdate` failed to load and the clock was never
  stepped — silently, because the boot script discarded the error. It is
  replaced by a fully static (musl) busybox whose `ntpd` applet links no
  OpenSSL, run as a persistent daemon that steps a large offset at boot and
  disciplines the clock continuously.

## Packaging

- New package `openaps-busybox` replaces `ntpdate`: it installs the static
  `/usr/local/bin/busybox-openaps` and the `S56` clock daemon, and is bundled in
  the bootstrap so a fresh install has a correct clock from first boot.

## Upgrading

`opkg update && opkg install openaps-busybox`. This removes `ntpdate`; if opkg
reports a conflict, run `opkg remove ntpdate` first. No configuration changes —
the operator NTP server list at `/etc/ntpdate/servers.conf` is preserved.

# OpenAPS v1.1.24

Fixes grid-leg assignment while inverters are online.

## Fixed

- **Setting a single-phase inverter's grid leg no longer springs back to L1
  when the inverter is online.** The assignment was written to the database but
  not pushed to the live view, so the next telemetry update reverted it; it now
  broadcasts the change so the dashboard, inverters table, and the SunSpec
  three-phase model update immediately.
- **The assignment no longer intermittently fails** with a "database is locked"
  error when it coincides with a telemetry update.

## Upgrading

`opkg upgrade openaps-inv-driver`. No configuration or schema changes.

# OpenAPS v1.1.23

Makes the grid-leg assignment reachable from the Inverters screen.

## Changed

- **The per-inverter grid-leg selector (L1/L2/L3) is now also in the Inverters
  table**, not just on the dashboard inverter cards. Three-phase inverters show
  a read-only "3-phase" label.

## Upgrading

`opkg upgrade openaps-ecu-web`. No configuration or schema changes.

# OpenAPS v1.1.22

Presents a correct three-phase view over SunSpec/Modbus and lets you assign each
single-phase inverter to its grid leg.

## Added

- **Per-inverter grid-leg assignment.** A single-phase microinverter feeds one
  grid leg (L1/L2/L3) that the hardware cannot report. You can now set it per
  inverter from the web UI; the SunSpec adapter uses it to place each inverter's
  power on the correct phase of the three-phase model. Three-phase inverters
  report their own per-leg data and need no assignment.
- **QT2 three-phase telemetry decoding.** Decodes the QT2/QT2D per-leg grid
  voltages; the SunSpec adapter reports model 103 (three-phase) when a
  three-phase inverter is present, splitting power across the legs the way the
  stock firmware does. (Decoded from firmware; not yet validated against live
  QT2 hardware.)

## Fixed

- **A three-phase inverter no longer reports all of its power on L1** in the
  SunSpec model.

## Upgrading

`opkg upgrade openaps-inv-driver openaps-ecu-sunspec openaps-ecu-web`. No
configuration or schema changes. Assign single-phase inverters to their grid leg
from the inverter card for an accurate per-phase view.

# OpenAPS v1.1.21

Unifies logging across all daemons and moves logs to `/var/log` with built-in
rotation.

## Changed

- **All daemons now share one logging setup (`slog`).** Every component
  (inv-driver, ecu-zb, ecu-web, ecu-sunspec, recoveryd, openaps-tls-proxy)
  emits structured, leveled records through a common package, with a
  `component=` tag, configurable `-log-level` (debug|info|warn|error), and
  `-log-format` (text or json).
- **Logs moved from `/home/applications/*` to `/var/log/<component>.log`,
  with size-based rotation owned by each binary** (`-log-file`,
  `-log-max-size`, `-log-max-backups`, `-log-max-age`, `-log-compress`). This
  stops the per-component log files from growing without bound on flash. The
  init scripts now capture only pre-startup and panic output to a small
  `/var/log/<component>.boot.log`.
- **A non-writable log path falls back to stderr with a warning** instead of
  silently dropping log lines.

## Upgrading

`opkg upgrade openaps-base openaps-inv-driver openaps-ecu-zb openaps-ecu-web
openaps-ecu-sunspec openaps-recoveryd openaps-tls-proxy`. No configuration or
schema changes. After upgrade, logs are under `/var/log/`; the old files under
`/home/applications/*` stop growing and can be removed.

# OpenAPS v1.1.20

Restores the ECU id on the SunSpec interface and refreshes it live.

## Fixed

- **A SunSpec/Modbus client (e.g. Victron) no longer shows the PV inverter
  with a blank name.** v1.1.19 began sourcing the SunSpec serial from
  inv-driver's operator ecu-id, which is empty unless explicitly set — so
  the serial came back blank. Provisioning now backfills an empty ecu-id
  from the ECU's factory serial at install time (only that field; existing
  config is otherwise untouched), so the id is populated without any manual
  step.

## Added

- **Setting the ECU id takes effect immediately.** inv-driver broadcasts
  the new id to the SunSpec adapter when settings change, so the
  Modbus/Victron name updates without restarting the adapter.
- **The Settings page shows the effective ECU id and a suggestion.** The
  field now shows the stored id verbatim (blank when unset, with a note
  that Modbus will report it blank) alongside the hostname as a suggestion,
  instead of pre-filling the hostname as if it were set.

## Upgrading

`opkg upgrade openaps-base openaps-inv-driver openaps-ecu-sunspec openaps-ecu-web`.
No configuration or schema changes. If your ECU id reads blank, set it under
Settings (the serial on the device label) — it now applies live.

---

# OpenAPS v1.1.19

Remove inverters from the console, and report SunSpec identity from OpenAPS.

## Added

- **Remove an inverter from the fleet.** The Inverters page has a
  per-inverter Remove action (next to Replace), gated by the same
  password confirmation as re-key and change-channel. For a live unit it
  makes a best-effort evict — re-PANs it to the rendezvous PAN `0xFFFF`
  so it leaves the operating network — then deletes its rows; a
  "never-live entry" toggle skips the evict for a mistyped serial. If the
  evict can't reach the unit the row is still removed, with a warning
  that it may reappear if it calls in again (it is never silently
  suppressed — re-run Remove to evict it). The op runs under the operator
  bus lock, so it preempts the telemetry poll like other pairing ops, and
  it is recorded in the events log.

## Fixed

- **SunSpec now reports OpenAPS identity, not stock firmware values.** The
  datalogger firmware version reads the OpenAPS build version instead of
  the underlying APsystems `2.1.29D`; the ECU id / serial comes from
  inv-driver's operator-set settings; and the reporting interval is the
  adapter's own refresh cadence. No `/etc/yuneng` file is read.
- **Settings WMax (Model 121) no longer goes stale.** Per-inverter
  nameplate now comes from the same corrected datasheet table inv-driver
  uses for the fleet WRtg (Model 120), so the two can't diverge. The
  separate nameplate override file that held outdated ratings is removed;
  new submodels are added once, in the shared table.

## Changed

- Because the corrected nameplate also backs the per-inverter set-power
  cap, a `WMaxLimPct` percentage now resolves against the true rating
  (e.g. a DS3 at 80% curtails to 80% of 880 W/panel-basis, not the former
  understated figure). Curtailment is therefore slightly less aggressive
  on affected models, matching their actual continuous rating.

## Upgrading

`opkg upgrade openaps-inv-driver openaps-ecu-sunspec openaps-ecu-web`. No
configuration or schema changes. A leftover `/home/sunspec-nameplate.json`
from a prior install is now ignored and may be deleted.

---

# OpenAPS v1.1.18

Power chart survives a wrong ECU clock.

## Fixed

- **The power chart no longer goes blank after the ECU clock was wrong.**
  The chart spans its x-axis from the first to the last sample, so a
  single point recorded while the clock was unset (e.g. `2000-01-01`
  after an RTC loss) stretched the axis across decades and collapsed the
  real data into an invisible sliver. The power-history ring now drops
  samples with an implausible timestamp (before 2020) both when loading
  its persisted file and when recording new samples, so a clock glitch
  self-heals once the clock is corrected — no manual cleanup of
  `power-history.json` needed.

## Upgrading

`opkg upgrade openaps-inv-driver`. No configuration or schema changes.
An ECU whose chart is already poisoned heals on the next restart after
upgrading (the bad points are filtered on load); the lifetime energy
totals in the database were never affected.

---

# OpenAPS v1.1.17

Decodes QS2 (4-channel) inverter telemetry.

## Added

- **QS2 telemetry decoding.** QS2 (model `0x36`) reports four DC
  channels and shares the DS3-class reply command (`0xBB`) with DS3, so
  a telemetry reply is now dispatched by inverter model code rather than
  the command byte alone. QS2 decodes all four channels (A–D) and their
  lifetime accumulators; previously it fell through the DS3 decoder and
  surfaced only two. The model code is sourced from each inverter's info
  reply, and QS2 telemetry now reports its model as `QS2`. DS3 and QS1A
  decoding are unchanged.

## Upgrading

`opkg upgrade openaps-inv-driver`. No configuration or schema changes.

---

# OpenAPS v1.1.16

Recognizes the QS2 inverter and corrects nameplate ratings.

## Added

- **Model code `0x36` is now identified as QS2** (single-phase
  4-channel) and classified into the DS3 family, so it uses the
  DS3-class wire protocol for encoding, broadcast, and grid-profile
  pushes. Model strings prefixed `QS2` map to the DS3 family as well.

## Changed

- **Nameplate ratings now follow the APsystems datasheet "maximum
  continuous output power"** (EMEA 230 V / 50 Hz), not short-term peak.
  QS2 is 2200 VA; QS1A 1600→1500, DS3 750→880, DS3H 880→960, DS3L
  600→730, QT2 1800→2000; the YC600 family is 550 and YC1000 is 900.
  These feed SunSpec Model 120 (Nameplate Ratings) fleet sums and cap
  the per-inverter power slider.

## Upgrading

`opkg upgrade openaps-inv-driver`. No configuration or schema changes.

---

# OpenAPS v1.1.15

Lets operators add inverters while telemetry is running.

## Fixed

- **Adding inverters no longer fails with "ZigBee bus is busy with
  telemetry-poll".** Pairing ops (add-by-serial, scan, replace, rekey,
  change-channel) already paused telemetry via the shared bus lock, but with a
  non-blocking acquire — and the steady-state telemetry poller re-takes that
  lock every round. On larger fleets a poll round outgrows the 1 s interval, so
  the poller held the lock almost continuously and the operator op's acquire
  always lost the race, getting "busy with telemetry-poll." The bus lock now
  gives operator ops priority: they preempt the poller (which yields within one
  telemetry send), so commissioning a full fleet no longer means retrying every
  add. The poller's preemption rides a single revocation signal, so the
  coordination is robust as the radio layer grows.

## Upgrading

`opkg upgrade openaps-inv-driver`. No configuration or schema changes.

---

# OpenAPS v1.1.14

Documentation fix for the SunSpec adapter, plus a Home Assistant curtailment guide.

## Fixed

- **ecu-sunspec README rewritten to the current write path.** The Modbus
  write-controls, latency, and verify-a-write sections still described the
  removed pre-monorepo SQLite path (`UPDATE power SET limitedpower/flag`, "expect
  30-300 s for the dispatch poll"). They now document the real path: a SunSpec
  Model 123 write is encoded per inverter and dispatched through inv-driver to
  the radio in a few seconds. Data-source, grid-protection sourcing, and
  per-panel-cap notes corrected to inv-driver's live state.
- **`ecu-sunspec -config` help and config loader comments corrected.** Both
  claimed "missing file = writes disabled"; the tristate default makes a missing
  `/home/sunspec.json` enable writes for loopback and the local LAN.

## Added

- **"Curtailing from Home Assistant" guide.** Documents setting the output cap
  from HA via the built-in `modbus` integration: discovering the `WMaxLimPct`
  register, an `input_number` slider, and a `modbus.write_register` automation
  (slave ID 1 curtails the whole fleet, 2..N+1 a single inverter).

## Upgrading

Documentation only — no binary or package changes.

---

# OpenAPS v1.1.13

Fixes the ECU clock not being set after a reboot.

## Fixed

- **ntpdate now reliably sets the clock at boot.** Two issues on this
  battery-RTC-less ECU: (1) a cold boot starts at year 2000, and `ntpdate -b`
  could fail to step a multi-year gap (`step-systime: Invalid argument`) — the
  init now nudges an implausibly-old clock to the last-known-good
  `/etc/timestamp` first, so ntpdate only steps a small offset; (2) the init ran
  *before* `S55bootmisc.sh`, which calls `hwclock --hctosys` and reset the clock
  back to the dead RTC right after ntpdate had corrected it, leaving the box at
  year 2000 for up to an hour. The init is renumbered `S56-ntpdate` so it runs
  after bootmisc as the final boot-time clock setter.

## Upgrading

`opkg upgrade ntpdate` (or reinstall it). The upgrade replaces the old
`S46-ntpdate` init with `S56-ntpdate` and restarts the sync loop. No other
changes.

---

# OpenAPS v1.1.12

Adds a helper to migrate ECUs from the 1.0.X release to 1.1.X.

## Added

- **`openaps-unstub-stock.sh` — 1.0.X → 1.1.X migration helper (release asset).**
  1.0.X suppressed the stock firmware with in-place sleeper stubs; 1.1.X disables
  it cleanly at the manager level (the `apsystems-stock` package). This script
  converts a 1.0.X box to the 1.1.X layout without opkg: it restores every
  stubbed `<app>.real` binary and comments the stock manager launch in
  `S50ecu_init` (the exact state `opkg remove apsystems-stock` produces),
  starting nothing. It refuses unless persistent SSH (`openaps-dropbear`) is
  installed, so it can't cause a lockout. Idempotent; `--dry-run` supported.
  Shipped as a standalone asset (with a SHA256SUMS entry), not in the bootstrap.

## Migrating from 1.0.X

See **`docs/MIGRATION-1.0-to-1.1.md`** for the full procedure. In short, on the
ECU as root: (1) `opkg install openaps-dropbear` first — its postinst starts
persistent, manager-independent SSH immediately (this release includes the
`openaps-dropbear` ipk); (2) run `openaps-unstub-stock.sh`; (3) install the rest
of the 1.1.X packages (not `apsystems-stock`); (4) reboot.

## Upgrading

Install the `.ipk` packages from this release over the opkg feed as usual. No
configuration or schema changes.

---

# OpenAPS v1.1.11

Fixes the built-in grid profiles being absent on a fresh install.

## Fixed

- **The base grid profiles now ship in `openaps-inv-driver`.** inv-driver
  loads its base profiles from `/var/lib/inv-driver/gridprofiles/profiles` at
  startup, but the package never populated that directory — so a fresh install
  showed an empty Profiles screen. The package now ships the 64 built-in
  profiles (EN 50549-1, AS/NZS 4777.2, ABNT, …) into that directory. They are
  package data (refreshed on upgrade), not conffiles; operator overlays are
  stored separately and are never touched.

## Upgrading

Install the `.ipk` packages from this release over the opkg feed as usual.
Upgrading `openaps-inv-driver` drops the base profiles into place and reloads
them on restart. No configuration or schema changes.

---

# OpenAPS v1.1.10

Adds an NTP time-sync package for the ECU.

## Added

- **`ntpdate` opkg — keeps the ECU clock synced.** The device has no cron and
  no battery-backed RTC, so its clock drifts and resets to the last-shutdown
  time across reboots — which skews logs and TLS certificate validity. This
  packages the Debian-wheezy `ntpdate` binary (SHA256-pinned from
  snapshot.debian.org, no cross-compilation) as a bare `ntpdate` package. An
  rcS init steps the clock with `ntpdate -b` against the Debian NTP pool at
  boot and hourly; the server list is an operator-editable conffile at
  `/etc/ntpdate/servers.conf`. It runs as a transient root one-shot with no
  privilege separation, so it needs no extra users or libraries.

## Upgrading

Install the `.ipk` packages from this release over the opkg feed as usual; see
`UPGRADING.md`. To enable time sync, install the new package:
`opkg install ntpdate`. It is feed-installable only (not part of the
bootstrap). No configuration or schema changes.

---

# OpenAPS v1.1.9

Reliability release: a runtime radio watchdog so the ECU recovers from a
wedged ZigBee module on its own, and an ecu-web fix so an expired session no
longer looks like an inv-driver outage.

## Added

- **ecu-zb radio liveness watchdog.** The radio bring-up (hardware reset +
  Set-PANID) previously ran only at startup, and the splice's modem read has no
  deadline — so a CC2530/UART that wedged after the fleet slept overnight stayed
  dead until a manual reboot. The watchdog now monitors inbound activity; when
  the bus goes silent past a threshold it pings the local module (0x0D) through
  the existing pairing path, and re-arms the radio (hardware reset + Set-PANID)
  only if the module fails to ack. A healthy module acks even when every
  inverter is asleep, so night silence is never mistaken for a fault; a cooldown
  prevents reset storms, and on a healthy site it is a complete no-op. Active
  only with an inv-driver-backed radio and a known operating PAN.

## Fixed

- **ecu-web: an expired session drops to the login view instead of showing
  "inv-driver offline".** Operator sessions are held in memory, so restarting
  ecu-web invalidates a browser's cookie. The UI kept polling auth-gated
  endpoints, got 401s, and swallowed them — leaving a stale dashboard whose
  clients card read inv-driver as offline even though it was healthy. A 401 from
  any request now prompts re-authentication. Password step-up confirms still
  treat 401 as "wrong password" and do not log the operator out.

## Upgrading

Install the `.ipk` packages from this release over the opkg feed as usual; see
`UPGRADING.md`. No configuration or schema changes. The watchdog needs no
configuration — it activates automatically on ecu-zb where inv-driver drives
the radio.

---

# OpenAPS v1.1.8

Dependency security release. `govulncheck` reported three vulnerabilities
reachable from deployed code; all are fixed by this release and the scan is
now clean. No functional changes.

## Security

- **Go 1.26.4.** Fixes `net/textproto` unescaped error inputs (GO-2026-5039)
  and inefficient `crypto/x509` hostname parsing (GO-2026-5037), both
  reachable through `openaps-tls-proxy`'s HTTP server.
- **golang.org/x/crypto v0.52.0.** Fixes a DoS in `x/crypto/ssh` on
  pathological RSA/DSA parameters (GO-2026-5018), reachable through
  recoveryd's authorized-keys parsing.

## Changed

- `golang.org/x/sys` v0.46.0, `modernc.org/sqlite` v1.51.0.
- ecu-web frontend: `lit` 3.3.3, `@happy-dom/global-registrator` 20.10.1
  (transitive `happy-dom` pinned in `overrides` to clear the 7-day
  dependency-cooldown gate). The shipped bundle is byte-identical to
  v1.1.7's.

## Upgrading

Install the `.ipk` packages from this release over the opkg feed as usual;
see `UPGRADING.md`. No configuration or schema changes.
