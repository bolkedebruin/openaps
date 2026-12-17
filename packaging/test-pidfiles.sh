#!/bin/sh
# Run on a Linux host. Use temporary files and never signal host services.
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkfifo "$tmp/hold"
echo "read unused" > "$tmp/serve"
exec 3<> "$tmp/hold"
for script in S47-openaps-tls-proxy S48-inv-driver S53-ecu-zb S54-ecu-web S97-recoveryd; do
    name=${script#*-}
    grep -qx "PIDFILE=/var/run/$name.pid" "$script"
    (
        # Load the actual functions without dispatching a service command.
        sed '/^case "\$1" in/,$d; s|^FEEDCONF=.*|FEEDCONF=/dev/null|' "$script" > "$tmp/functions"
        . "$tmp/functions"
        RUN=$tmp
        PIDFILE=$tmp/current.pid
        SOCK=$tmp/socket
        BIN=$tmp/$name
        pidof() { return 1; }
        sleep() { :; }
        netstat() { :; }
        kill() { echo "$*" >> "$tmp/signals"; }
        for bad in "$$" 0 -1 garbage 99999999; do
            echo "$bad" > "$PIDFILE"
            echo "$bad" > "$RUN/$name.pid"
            if (status) >/dev/null; then exit 1; fi
            if (start) >/dev/null; then exit 1; fi
            stop >/dev/null
            [ ! -e "$tmp/signals" ]
        done
        # A previous package may still be running with a persistent pidfile.
        cp /bin/sleep "$BIN"
        if [ "$name" = ecu-zb ]; then
            sh -c "echo \$\$ > '$RUN/$name.pid'
                while :; do
                    '$BIN' --proxy 2>/dev/null || break
                done
                read unused" < "$tmp/hold" &
        elif [ "$name" = inv-driver ]; then
            cp /bin/sh "$BIN"
            (cd "$tmp" && exec "$BIN" serve < "$tmp/hold") &
        else
            "$BIN" 30 &
        fi
        child=$!
        trap 'command kill "$child" 2>/dev/null || :; wait "$child" 2>/dev/null || :' EXIT
        echo "$child" > "$RUN/$name.pid"
        tries=0
        until [ "$(service_pid)" = "$child" ]; do
            tries=$((tries+1))
            [ "$tries" -lt 50 ] || exit 1
            command sleep 0.02
        done
        start >/dev/null
        if [ "$name" != ecu-zb ]; then
            mv "$RUN/$name.pid" "$PIDFILE"
            [ "$(service_pid)" = "$child" ]
        fi
        stop >/dev/null
        [ "$(head -1 "$tmp/signals")" = "$child" ]
        rm "$tmp/signals"
        echo "PASS $script"
    )
done
