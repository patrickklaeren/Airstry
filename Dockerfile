FROM nginx:stable-alpine

LABEL org.opencontainers.image.title="Airstry"

COPY src/ /usr/share/nginx/html/
RUN cd /usr/share/nginx/html \
    && checksums="$(sha256sum *.js *.css vendor/*.js)" \
    && revision="$(printf '%s\n' "$checksums" | sha256sum)" \
    && sed -Ei "s@((src|href)=\"([[:alnum:]_.-]+/)*[[:alnum:]_.-]+\.(js|css))\"@\1?v=${revision%% *}\"@g" index.html whats-changed.html
COPY LICENSE /usr/share/doc/airstry/LICENSE
COPY --chmod=755 docker/configure-public-url.sh /docker-entrypoint.d/40-airstry-public-url.sh
