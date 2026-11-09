FROM nginx:1.27-alpine
RUN apk add --no-cache openssl
COPY gen-cert.sh /usr/local/bin/gen-cert.sh
RUN chmod +x /usr/local/bin/gen-cert.sh && /usr/local/bin/gen-cert.sh
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80 443
#HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=5 \
#    CMD wget -q --no-check-certificate -O /dev/null https://localhost/ || exit 1