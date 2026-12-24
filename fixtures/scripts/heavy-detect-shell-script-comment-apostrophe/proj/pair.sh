#!/bin/sh
# usage: sh pair.sh A|B : B joins, or is of A's own session
cd "$(dirname "$0")"
timeout 900 node load.mjs "$1" </dev/null > "$1.out" 2>&1 &
wait
awk '{print $1}' "$1.out"
