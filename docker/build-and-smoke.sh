#!/usr/bin/env bash
set -euo pipefail

docker build --pull --tag airstry:ci \
  --label "org.opencontainers.image.source=$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" \
  --label "org.opencontainers.image.revision=$GITHUB_SHA" .

container=$(docker run --detach --publish 127.0.0.1::80 airstry:ci)
trap 'docker rm --force "$container" >/dev/null' EXIT
base_url="http://$(docker port "$container" 80/tcp)"

check_asset() {
  local url_path=$1 source_file=$2
  curl --fail --silent --show-error --retry 10 --retry-delay 1 --retry-connrefused \
    --max-time 5 "$base_url$url_path" | cmp - "src/$source_file"
}

check_asset / index.html
for asset in app.js progression.js tutorial.js styles.css whats-changed.html \
    assets/airstry-logo.svg assets/favicon.svg assets/airstry-social.png assets/roboto.woff2 \
    assets/releases/0.2/live-tutorial.png assets/releases/0.2/finances.png \
    assets/releases/0.2/airline-contracts.png assets/releases/0.2/runway-maintenance.png \
    assets/releases/0.3/banked-approach.png assets/releases/0.3/emergency-response.png \
    assets/releases/0.4/taxi-queue.png assets/releases/0.4/achievements.png \
    vendor/vector-tile.js; do
  check_asset "/$asset" "$asset"
done
