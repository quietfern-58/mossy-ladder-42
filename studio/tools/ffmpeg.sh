#!/usr/bin/env bash
# ffmpeg for the jobs, without asking the package server every time.
#   ffmpeg.sh pack   once: installs Ubuntu's ffmpeg and copies it with its libraries to ~/ffmpeg-pack (kept in the cache)
#   ffmpeg.sh use    every job: uses the copy; installs ffmpeg the normal way only if the copy is missing or broken
set -uo pipefail
PACK="${FFMPEG_PACK:-$HOME/ffmpeg-pack}"

works() { local list; list="$(timeout 30 "$1/ffmpeg" -hide_banner -encoders 2>/dev/null)" && [[ "$list" == *libx264* && "$list" == *libsvtav1* ]] && timeout 30 "$1/ffprobe" -version >/dev/null 2>&1; }
OWN='^(libc|libm|libdl|librt|libpthread|libresolv)\.so'   # the C library itself must be the computer's own

install_it() {
  command -v ffmpeg >/dev/null && return 0
  sudo timeout -k 10 60 dpkg --configure -a || true
  sudo timeout -k 10 60 apt-get update -qq -o Acquire::http::Timeout=15 -o Acquire::Retries=2 &&
    sudo timeout -k 10 120 apt-get install -y -qq -o Acquire::http::Timeout=15 -o Acquire::Retries=2 -o DPkg::Lock::Timeout=30 ffmpeg
}
again() { "$@" || { echo "::warning::stopped or failed, trying once more: $*"; sleep 5; "$@"; }; }

pack() {
  if works "$PACK/bin"; then echo "the copy is there"; return 0; fi
  local i; for i in 1 2 3 4; do install_it && break; echo "try $i did not work"; [ "$i" = 4 ] && return 1; sleep 20; done
  local new; new="$(mktemp -d)"; mkdir -p "$new/bin" "$new/lib"
  local t real
  for t in ffmpeg ffprobe; do
    real="$(readlink -f "$(command -v "$t")")"; cp "$real" "$new/bin/$t.bin" || return 1
    ldd "$real" | awk '$2 == "=>" && $3 ~ /^\// { print $1, $3 }' | grep -vE "$OWN" |
      while read -r name file; do [ -e "$new/lib/$name" ] || cp -L "$file" "$new/lib/$name"; done
    if LD_LIBRARY_PATH="$new/lib" ldd "$real" | awk '/not found/ || ($2 == "=>" && $3 ~ /^\//) { print $1, $3 }' | grep -vE "$OWN" | grep -v " $new/"; then echo "::warning::$t: libraries missing in the copy"; return 1; fi
    printf '#!/bin/sh\nd="$(dirname "$(readlink -f "$0")")"\nLD_LIBRARY_PATH="$d/../lib" exec "$d/%s.bin" "$@"\n' "$t" > "$new/bin/$t"
    chmod +x "$new/bin/$t" "$new/bin/$t.bin"
  done
  works "$new/bin" || { echo "::warning::the copy of ffmpeg does not run"; return 1; }
  [ -e "$PACK" ] && mv "$PACK" "$new.old"
  mv "$new" "$PACK" && du -sh "$PACK"
}

case "${1:-}" in
  pack) pack ;;
  use)
    if works "$PACK/bin"; then echo "$PACK/bin" >> "${GITHUB_PATH:-/dev/null}"; echo "using the kept copy of ffmpeg"
    else echo "no kept copy, installing"; again install_it; fi ;;
  *) echo "usage: ffmpeg.sh pack|use"; exit 2 ;;
esac
