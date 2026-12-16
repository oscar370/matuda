#!/usr/bin/env bash
set -e

SCRIPTS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "[INFO] Installing the approved Matugen version"
"$SCRIPTS_DIR/fetch-matugen.sh"

echo "[INFO] Successfully completed"
