#!/bin/sh
set -e
mkdir -p out
WORLD_OUT=$PWD/out timeout 1500 node tools/shots.mjs b.json > out/b.log 2>&1
