package com.reddrop.reddrop.security;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.SystemRole;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {

    public static final String SESSION = "SESSION";
    public static final String TWO_FA = "TWO_FA";
    public static final String OAUTH_REGISTRATION = "OAUTH_REGISTRATION";
    private static final String CLAIM_SCOPE = "scope";
    public static final String CLAIM_EMAIL = "email";
    private static final String CLAIM_NAME = "name";
    private static final String CLAIM_ROLE = "role";
    private static final String CLAIM_PROVIDER = "provider";
    private static final String CLAIM_TOKEN_VERSION = "token_version";

    private final RedDropProperties redDropProperties;
    private final SecretKey secretKey;

    public JwtService(RedDropProperties redDropProperties) {
        this.redDropProperties = redDropProperties;
        this.secretKey = Keys
                .hmacShaKeyFor(redDropProperties
                        .getSecret()
                        .getBytes(StandardCharsets.UTF_8)
                );
    }

    public String issueSessionToken(User user) {
        var expiration = sessionLifeTime(user.getRole());
        var claims = generateClaims(user, SESSION, expiration);
        return signClaim(claims);
    }

    private String signClaim(Claims claims) {
        return Jwts.builder()
                .claims(claims)
                .signWith(secretKey)
                .compact();
    }

    public String issueTwoFactorChallengeToken(User user) {
        var expiration = Duration.ofMinutes(redDropProperties.getTwoFactorExpirationMinutes());
        var claims = generateClaims(user, TWO_FA, expiration);
        return signClaim(claims);
    }

    private Claims generateClaims(User user, String scope, Duration expiration) {
        Instant now = Instant.now();
        return Jwts.claims()
                .subject(user.getId().toString())
                .add(CLAIM_TOKEN_VERSION, user.getTokenVersion())
                .add(CLAIM_ROLE, user.getRole().name())
                .add(CLAIM_SCOPE, scope)
                .add(CLAIM_EMAIL, user.getEmail())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(expiration)))
                .build();
    }

    private Duration sessionLifeTime(SystemRole role) {
        var tokenExpiration = role == SystemRole.DONOR_USER ?
                redDropProperties.getDonorAccessTokenExpirationMinutes() :
                redDropProperties.getStaffAccessTokenExpirationMinutes();
        return Duration.ofMinutes(tokenExpiration);
    }

    public Integer tokenVersion(Claims claim) {
        return claim.get(CLAIM_TOKEN_VERSION, Integer.class);
    }

    public Claims parseWithScope(String token, String scope) {
        try {
            var claim = parse(token);
            var scopeValue = claim.get(CLAIM_SCOPE, String.class);
            if (scopeValue == null || !scopeValue.equals(scope)) {
                return null;
            }
            return claim;
        } catch (JwtException | IllegalArgumentException e) {
            return null;
        }
    }

    public Claims parse(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String issueOAuthRegistrationToken(String provider, String providerAccountId, String email, String name) {
        return signClaim(generateOAuthClaim(provider, providerAccountId, email, name));
    }

    private Claims generateOAuthClaim(String provider, String providerAccountId, String email, String name) {
        var safeEmail = email == null ? "" : email;
        var safeName = name == null ? "" : name;
        var expiration = Duration.ofMinutes(redDropProperties.getOauthRegistrationExpirationMinutes());

        Instant now = Instant.now();
        return Jwts.claims()
                .subject(providerAccountId)
                .add(CLAIM_PROVIDER, provider)
                .add(CLAIM_EMAIL, safeEmail)
                .add(CLAIM_NAME, safeName)
                .add(CLAIM_SCOPE, OAUTH_REGISTRATION)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(expiration)))
                .build();
    }

    public OAuthRegistration readOAuthRegistration(String token) {
        var claim = parseWithScope(token, OAUTH_REGISTRATION);
        if(claim == null)
            return null;
        return new OAuthRegistration(
                claim.get(CLAIM_PROVIDER, String.class),
                claim.getSubject(),
                claim.get(CLAIM_EMAIL, String.class),
                claim.get(CLAIM_NAME, String.class)
        );
    }

    public record OAuthRegistration(String provider, String providerAccountId, String email, String name) {}
}
