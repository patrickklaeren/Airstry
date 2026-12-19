#!/usr/bin/env bash
set -euo pipefail

docker build --pull --tag airstry:ci \
  --label "org.opencontainers.image.source=$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" \
  --label "org.opencontainers.image.revision=$GITHUB_SHA" .

container=$(docker run --detach --publish 127.0.0.1::80 airstry:ci)
trap 'docker rm --force "$container" >/dev/null' EXIT
base_url="http://$(docker port "$container" 80/tcp)"

download() {
  local url_path=$1
  shift
  curl --fail --silent --show-error --retry 10 --retry-delay 1 --retry-connrefused \
    --max-time 5 "$@" "$base_url$url_path"
}

check_route() {
  local url_path=$1 expected_status=$2 expected_type=${3:-} response status content_type
  response=$(download "$url_path" --no-fail --head --output /dev/null --write-out '%{http_code} %{content_type}')
  read -r status content_type <<< "$response"
  if [[ "$status" != "$expected_status" || ( -n "$expected_type" && "${content_type%%;*}" != "$expected_type" ) ]]; then
    printf 'Unexpected response for %s: %s\n' "$url_path" "$response" >&2
    return 1
  fi
}

check_asset() {
  local url_path=$1 source_file=$2
  download "$url_path" | cmp - "src/$source_file"
}

check_page() {
  local url_path=$1 source_file=$2 html asset
  check_route "$url_path" 200 text/html
  html=$(download "$url_path")
  printf '%s\n' "$html" | sed -E 's/\?v=[0-9a-f]{64}"/"/g' |
    cmp - <(sed -E -e 's@href="(whats-changed|aerodromes)\.html"@href="\1"@g' \
                   -e 's@href="index\.html(["?])@href="./\1@g' "src/$source_file")

  local -a assets
  mapfile -t assets < <(printf '%s\n' "$html" |
    sed -nE 's@.*(src|href)="(([[:alnum:]_.-]+/)*[[:alnum:]_.-]+\.(js|css)(\?[^"]*)?)".*@\2@p')
  ((${#assets[@]} > 0))
  for asset in "${assets[@]}"; do
    [[ "$asset" =~ \?v=[0-9a-f]{64}$ ]]
    check_asset "/$asset" "${asset%%\?*}"
  done
}

# Docker can accept a TCP connection and reset it before Nginx is listening.
# Retry the readiness probe separately so partial responses never reach cmp.
if ! download / --head --retry-all-errors --output /dev/null; then
  docker logs "$container" >&2
  exit 1
fi

check_page / index.html
check_page /whats-changed whats-changed.html
check_page /aerodromes aerodromes.html
check_route '/?airport=EGLL' 200 text/html
check_route /aerodromes.html 200 text/html
check_route /index.html 200 text/html
check_route /whats-changed.html 200 text/html
check_route /missing-page 404
check_route /manifest.webmanifest 200 application/manifest+json
check_asset /manifest.webmanifest manifest.webmanifest
check_asset /service-worker.js service-worker.js
for asset in \
    assets/airstry-logo.svg assets/favicon.svg assets/airstry-social.png assets/roboto.woff2 \
    assets/airstry-icon-192.png assets/airstry-icon-512.png assets/airstry-icon-maskable.png assets/airstry-touch-icon.png \
    assets/music/hiphop1.mp3 assets/music/funk1.mp3 assets/music/house1.mp3 assets/music/lofi1.mp3 \
    assets/music/synth1.mp3 assets/music/future1.mp3 assets/music/tense.mp3 \
    assets/releases/0.2/live-tutorial.png assets/releases/0.2/finances.png \
    assets/releases/0.2/airline-contracts.png assets/releases/0.2/runway-maintenance.png \
    assets/releases/0.3/banked-approach.png assets/releases/0.3/emergency-response.png \
    assets/releases/0.4/taxi-queue.png assets/releases/0.4/achievements.png \
    assets/releases/0.5/partial-runway-repair.png \
    assets/releases/0.6/snow-operations.png assets/releases/0.6/debris-operations.png \
    assets/releases/0.7/airport-construction.png assets/releases/0.7/custom-airport-operations.png \
    assets/releases/0.8/builder-controls.png \
    assets/releases/0.9/passenger-facilities.png assets/releases/0.9/suspended-walkway.png \
    assets/releases/0.10/collision-replay.png assets/releases/0.11/runway-repair-crew.png \
    assets/releases/0.12/military-airspace.png assets/releases/0.13/taxiway-turn.png \
    assets/releases/0.14/heathrow-night.png assets/releases/0.14/bird-activity.png assets/releases/0.14/contracts-manager.png \
    assets/releases/0.15/angled-san-francisco.png assets/releases/0.15/mobile-clearance.png \
    assets/releases/0.16/mobile-tower.png assets/releases/0.17/taxi-junction.png \
    assets/releases/0.19/san-francisco-terminal.png assets/releases/0.19/heathrow-night.png \
    assets/releases/0.19/ground-handling.png \
    assets/releases/0.20/portrait-clearance.png assets/releases/0.20/unfolded-tower.png \
    assets/releases/0.21/tower-preview.png assets/releases/0.21/arrival-controls.png \
    assets/releases/0.21/kennedy-tower.png assets/releases/0.22/runway-crossing.png \
    assets/releases/0.22/diversion-handoff.png assets/releases/0.22/airline-rent.png \
    assets/releases/0.23/intersections.png assets/releases/0.23/line-up-and-wait.png \
    assets/releases/0.23/runway-exit.png; do
  check_asset "/$asset" "$asset"
done
