FROM node:22-alpine AS frontend-build
WORKDIR /build
COPY Frontend/package.json Frontend/package-lock.json ./
RUN npm ci
COPY Frontend/ .
RUN npm run build

FROM nginx:1.27-alpine
RUN apk add --no-cache openssl
COPY docker/nginx/gen-cert.sh /usr/local/bin/gen-cert.sh
RUN chmod +x /usr/local/bin/gen-cert.sh && /usr/local/bin/gen-cert.sh
COPY docker/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=frontend-build /build/dist/ /usr/share/nginx/html/
EXPOSE 80 443
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
    CMD wget -q --no-check-certificate -O /dev/null https://127.0.0.1/ || exit 1