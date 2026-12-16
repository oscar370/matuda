#!/usr/bin/env bash
set -euo pipefail

SCRIPTS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPTS_DIR")"
cd "$ROOT_DIR"

MANIFEST="matugen.json"
CANDIDATE="matugen.candidate.json"
TARGET_DIR="dist"
RELEASES_API="https://api.github.com/repos/InioX/matugen/releases/latest"

WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

fail() {
  echo "[ERROR] $1" >&2
  exit 1
}

download() {
  echo "[INFO] Downloading $1"
  curl -fsSL "$1" -o "$WORK_DIR/matugen.tar.gz"
}

extract() {
  mkdir -p "$WORK_DIR/extract" "$TARGET_DIR"
  tar -xzf "$WORK_DIR/matugen.tar.gz" -C "$WORK_DIR/extract"

  local binary
  binary="$(find "$WORK_DIR/extract" -type f -name matugen | head -n 1)"
  [ -n "$binary" ] || fail "Binary 'matugen' not found in the archive"

  install -m 755 "$binary" "$TARGET_DIR/matugen"
  echo "[INFO] Matugen installed in $TARGET_DIR/matugen"
}

fetch_approved() {
  [ -f "$MANIFEST" ] || fail "$MANIFEST not found"

  local version url sha256
  version="$(jq -er .version "$MANIFEST")"
  url="$(jq -er .url "$MANIFEST")"
  sha256="$(jq -er .sha256 "$MANIFEST")"

  echo "[INFO] Approved Matugen version: $version"
  download "$url"
  echo "$sha256  $WORK_DIR/matugen.tar.gz" | sha256sum -c --quiet - ||
    fail "Checksum mismatch for $url"
  extract
}

fetch_latest() {
  local auth=()
  if [ -n "${GITHUB_TOKEN:-}" ]; then
    auth=(-H "Authorization: Bearer $GITHUB_TOKEN")
  fi

  local release version url sha256
  release="$(curl -fsSL "${auth[@]}" "$RELEASES_API")"
  version="$(jq -er .tag_name <<<"$release")"
  url="$(jq -r '[.assets[] | select((.name | startswith("matugen-")) and (.name | endswith("-x86_64.tar.gz")))][0].browser_download_url // empty' <<<"$release")"
  [ -n "$url" ] || fail "No matugen-*-x86_64.tar.gz asset in release $version"

  echo "[INFO] Latest Matugen version: $version"
  download "$url"
  sha256="$(sha256sum "$WORK_DIR/matugen.tar.gz" | cut -d ' ' -f 1)"
  extract

  jq -n --arg version "$version" --arg url "$url" --arg sha256 "$sha256" \
    '{version: $version, url: $url, sha256: $sha256}' >"$CANDIDATE"
  echo "[INFO] Candidate written to $CANDIDATE"

  if [ -n "${GITHUB_OUTPUT:-}" ]; then
    echo "version=$version" >>"$GITHUB_OUTPUT"
  fi
}

case "${1:-}" in
  "") fetch_approved ;;
  --latest) fetch_latest ;;
  *) fail "Usage: $0 [--latest]" ;;
esac
