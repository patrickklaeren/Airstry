FROM nginx:stable-alpine

LABEL org.opencontainers.image.title="Airstry"

COPY src/ /usr/share/nginx/html/
COPY --chmod=755 docker/configure-public-url.sh /docker-entrypoint.d/40-airstry-public-url.sh
