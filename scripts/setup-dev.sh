#!/usr/bin/env bash
set -e

# Run from the repository root regardless of the caller's directory
SCRIPTS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPTS_DIR")"
cd "$ROOT_DIR"

TARGET_DIR="dist"

if [ ! -e "$TARGET_DIR/daemon" ]; then
  echo "[INFO] Daemon binary not found in: $TARGET_DIR"
  "$SCRIPTS_DIR/setup-daemon.sh"
else
  echo "[INFO] Daemon binary already exists, skipping"
fi

if [ ! -e "$TARGET_DIR/matugen" ]; then
  echo "[INFO] Matugen binary not found in: $TARGET_DIR"
  "$SCRIPTS_DIR/setup-matugen.sh"
else
  echo "[INFO] Matugen binary already exists, skipping"
fi
