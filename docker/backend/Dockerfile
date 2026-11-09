FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /build
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B package -DskipTests
RUN cp target/reddrop-*.jar app.jar


FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S reddrop && adduser -S reddrop -G reddrop
WORKDIR /app
COPY --from=build --chown=reddrop:reddrop /build/app.jar app.jar
USER reddrop
CMD ["java", "-jar", "app.jar"]
