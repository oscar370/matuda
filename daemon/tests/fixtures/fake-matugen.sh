#!/bin/sh
# Writes next to the -c config so that each test, with its own config dir, gets its own log.
dir=$(dirname "$(printf '%s\n' "$@" | sed -n '/^-c$/{n;p;}')")
printf '%s\n' "$*" >> "$dir/matugen.log"
exit "$(cat "$dir/exit-code" 2>/dev/null || echo 0)"
