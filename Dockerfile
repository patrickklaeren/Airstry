FROM nginx:stable-alpine

LABEL org.opencontainers.image.title="Airstry"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY src/ /usr/share/nginx/html/
# Keep .html links in the source for opening the files directly.
RUN cd /usr/share/nginx/html \
    && checksums="$(sha256sum *.js *.css vendor/*.js index.html manifest.webmanifest assets/airstry-icon-*.png assets/airstry-touch-icon.png assets/favicon.svg assets/airstry-logo.svg assets/roboto.woff2)" \
    && revision="$(printf '%s\n' "$checksums" | sha256sum)" \
    && sed -Ei \
      -e "s@((src|href)=\"([[:alnum:]_.-]+/)*[[:alnum:]_.-]+\.(js|css))\"@\1?v=${revision%% *}\"@g" \
      -e 's@href="whats-changed\.html"@href="whats-changed"@g' \
      -e 's@href="index\.html"@href="./"@g' \
      index.html whats-changed.html
COPY LICENSE /usr/share/doc/airstry/LICENSE
COPY --chmod=755 docker/configure-public-url.sh /docker-entrypoint.d/40-airstry-public-url.sh
