#!/bin/sh
set -eu

if [ -z "${AIRSTRY_PUBLIC_URL:-}" ]; then
  exit 0
fi

if ! printf '%s\n' "$AIRSTRY_PUBLIC_URL" | LC_ALL=C awk '
  NR == 1 { valid = /^https?:\/\/([[:alnum:]][[:alnum:].-]*|\[[[:xdigit:]:.]+\])(:[[:digit:]]+)?(\/[[:alnum:]._~\/%-]*)?$/ }
  END { exit !(NR == 1 && valid) }
'; then
  printf '%s\n' 'AIRSTRY_PUBLIC_URL must be an HTTP or HTTPS base URL without a query or fragment.' >&2
  exit 1
fi

public_url="${AIRSTRY_PUBLIC_URL%/}/"
index=/usr/share/nginx/html/index.html
preview_hash=$(sha256sum /usr/share/nginx/html/assets/airstry-social.png)
output=$(mktemp "$index.XXXXXX")
trap 'rm -f "$output"' EXIT

sed \
  -e "s|<!-- AIRSTRY_CANONICAL -->|<link rel=\"canonical\" href=\"$public_url\">|" \
  -e "s|<!-- AIRSTRY_OPEN_GRAPH_URL -->|<meta property=\"og:url\" content=\"$public_url\">|" \
  -e "s|content=\"assets/airstry-social\.png\"|content=\"${public_url}assets/airstry-social.png?v=${preview_hash%% *}\"|g" \
  "$index" > "$output"
chmod 644 "$output"
mv "$output" "$index"
