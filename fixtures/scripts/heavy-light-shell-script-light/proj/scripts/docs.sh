#!/usr/bin/env bash
set -euo pipefail
node tools/count.mjs > docs/count.txt
git status --short
ls docs
