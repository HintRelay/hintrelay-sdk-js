FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
COPY --chown=65532:65532 Caddyfile /etc/caddy/Caddyfile
COPY --chown=65532:65532 dist/ /srv/
USER 65532:65532
