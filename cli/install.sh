#!/usr/bin/env bash
# Installs yt2mp3 into PREFIX/bin (default ~/.local) and checks its dependencies.
set -euo pipefail

PREFIX="${PREFIX:-$HOME/.local}"
HERE="$(cd "$(dirname "$0")" && pwd)"

missing=()
for dep in yt-dlp ffmpeg; do
  command -v "$dep" >/dev/null 2>&1 || missing+=("$dep")
done

if [ "${#missing[@]}" -gt 0 ]; then
  if command -v brew >/dev/null 2>&1; then
    echo "installing ${missing[*]} with Homebrew ..."
    brew install "${missing[@]}"
  else
    echo "please install: ${missing[*]}"
    echo "  Debian/Ubuntu: sudo apt install ffmpeg && pipx install yt-dlp"
    echo "  Windows (WSL): same as Debian/Ubuntu"
    exit 1
  fi
fi

mkdir -p "$PREFIX/bin"
ln -sf "$HERE/yt2mp3" "$PREFIX/bin/yt2mp3"
echo "installed: $PREFIX/bin/yt2mp3"
case ":$PATH:" in
  *":$PREFIX/bin:"*) echo "run: yt2mp3" ;;
  *) echo "add to your shell profile: export PATH=\"$PREFIX/bin:\$PATH\"" ;;
esac
