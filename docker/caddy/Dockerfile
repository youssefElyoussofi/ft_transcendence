# Build context: the repo root (the frontend is built here too).
FROM node:22-alpine AS frontend-build
WORKDIR /build
COPY Frontend/package.json Frontend/package-lock.json ./
RUN npm ci
COPY Frontend/ .
RUN npm run build

FROM caddy:2-alpine
COPY docker/caddy/Caddyfile /etc/caddy/Caddyfile
COPY --from=frontend-build /build/dist/ /srv/
EXPOSE 80 443
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
    CMD wget -q --no-check-certificate -O /dev/null https://127.0.0.1/ || exit 1
