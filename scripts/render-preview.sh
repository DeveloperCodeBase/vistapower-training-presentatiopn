#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="${ROOT_DIR}/dist"
OUT_DIR="${ROOT_DIR}/preview"

if ! command -v google-chrome >/dev/null 2>&1; then
  echo "Error: google-chrome not found (needed for headless screenshots)." >&2
  exit 1
fi

mkdir -p "${OUT_DIR}"
rm -f "${OUT_DIR}/slide-"*.png

# Ensure dist exists (build is a simple copy)
bash "${ROOT_DIR}/scripts/build-dist.sh" >/dev/null

PORT="${PORT:-4173}"

python3 -m http.server --directory "${DIST_DIR}" "${PORT}" >/tmp/training-preview-server.log 2>&1 &
PID="$!"

cleanup() {
  kill "${PID}" >/dev/null 2>&1 || true
}
trap cleanup EXIT

sleep 0.8

for i in $(seq 0 19); do
  n="$(printf "%02d" $((i + 1)))"
  google-chrome \
    --headless=new \
    --disable-gpu \
    --hide-scrollbars \
    --window-size=1920,1080 \
    --virtual-time-budget=2500 \
    --screenshot="${OUT_DIR}/slide-${n}.png" \
    "http://127.0.0.1:${PORT}/?fragments=false#/${i}" \
    >/tmp/chrome-headless.log 2>&1
done

echo "Rendered: ${OUT_DIR}/slide-01.png ... slide-20.png"

