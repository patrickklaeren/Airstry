#!/usr/bin/env bash
set -euo pipefail

docker build --pull --tag airstry:ci \
  --label "org.opencontainers.image.source=$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" \
  --label "org.opencontainers.image.revision=$GITHUB_SHA" .

container=$(docker run --detach --publish 127.0.0.1::80 airstry:ci)
trap 'docker rm --force "$container" >/dev/null' EXIT
base_url="http://$(docker port "$container" 80/tcp)"

download() {
  curl --fail --silent --show-error --retry 10 --retry-delay 1 --retry-connrefused \
    --max-time 5 "$base_url$1"
}

check_asset() {
  local url_path=$1 source_file=$2
  download "$url_path" | cmp - "src/$source_file"
}

check_page() {
  local url_path=$1 source_file=$2 html asset
  html=$(download "$url_path")
  printf '%s\n' "$html" | sed -E 's/\?v=[0-9a-f]{64}"/"/g' | cmp - "src/$source_file"

  local -a assets
  mapfile -t assets < <(printf '%s\n' "$html" |
    sed -nE 's@.*(src|href)="(([[:alnum:]_.-]+/)*[[:alnum:]_.-]+\.(js|css)(\?[^"]*)?)".*@\2@p')
  ((${#assets[@]} > 0))
  for asset in "${assets[@]}"; do
    [[ "$asset" =~ \?v=[0-9a-f]{64}$ ]]
    check_asset "/$asset" "${asset%%\?*}"
  done
}

check_page / index.html
check_page /whats-changed.html whats-changed.html
for asset in \
    assets/airstry-logo.svg assets/favicon.svg assets/airstry-social.png assets/roboto.woff2 \
    assets/music/hiphop1.mp3 assets/music/funk1.mp3 assets/music/house1.mp3 assets/music/lofi1.mp3 \
    assets/releases/0.2/live-tutorial.png assets/releases/0.2/finances.png \
    assets/releases/0.2/airline-contracts.png assets/releases/0.2/runway-maintenance.png \
    assets/releases/0.3/banked-approach.png assets/releases/0.3/emergency-response.png \
    assets/releases/0.4/taxi-queue.png assets/releases/0.4/achievements.png \
    assets/releases/0.5/partial-runway-repair.png \
    assets/releases/0.6/snow-operations.png assets/releases/0.6/debris-operations.png \
    assets/releases/0.7/airport-construction.png assets/releases/0.7/custom-airport-operations.png; do
  check_asset "/$asset" "$asset"
done
