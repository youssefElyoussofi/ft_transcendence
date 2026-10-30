# Build log

## A-01 dependencies
- `spring-boot-starter-websocket`: STOMP over WebSocket, for the live bell (notifications) and the live boards (slots, analytics).
- `spring-boot-starter-mail`: sends e-mail over SMTP.
- `spring-boot-starter-thymeleaf`: renders the HTML e-mail template.
- `spring-boot-starter-actuator`: health checks and metrics endpoints.
- `micrometer-registry-prometheus`: exposes the metrics in Prometheus format.