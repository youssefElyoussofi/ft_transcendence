package com.reddrop.reddrop.security;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.exceptions.ApiException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class AuthAttemptLimiter {

    private record Attempts(int failures, Instant windowStart, Instant lockedUntil) {
    }

    private final Map<String, Attempts> attempts = new ConcurrentHashMap<>();
    private final int maxAttempts;
    private final Duration lockDuration;
    private final Clock clock;

    @Autowired
    public AuthAttemptLimiter(RedDropProperties properties) {
        this(properties.getMaxAuthAttempts(),
                Duration.ofMinutes(properties.getAuthLockMinutes()),
                Clock.systemUTC());
    }

    AuthAttemptLimiter(int maxAttempts, Duration lockDuration, Clock clock) {
        this.maxAttempts = maxAttempts;
        this.lockDuration = lockDuration;
        this.clock = clock;
    }

    public void checkNotLocked(String key) {
        Attempts current = attempts.get(key);
        if (current != null && current.lockedUntil() != null
                && current.lockedUntil().isAfter(clock.instant())) {
           throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "TOO_MANY_ATTEMPTS",
                   "Too many attempts. Try again in a few minutes.");
        }

    }

    public void recordFailure(String key) {
        Instant now = clock.instant();
        attempts.compute(key, (k, current) -> {
            boolean fresh = current == null
                    || current.windowStart().plus(lockDuration).isBefore(now);
            int failures = fresh ? 1 : current.failures() + 1;
            Instant windowStart = fresh ? now : current.windowStart();
            Instant lockedUntil = failures >= maxAttempts ? now.plus(lockDuration) : null;
            return new Attempts(failures, windowStart, lockedUntil);
        });
    }

    public void recordSuccess(String key) {
        attempts.remove(key);
    }

    @Scheduled(fixedDelay = 900_000)
    void forgetExpired() {
        Instant now = clock.instant();
        attempts.values().removeIf(a ->
                a.windowStart().plus(lockDuration).isBefore(now)
                        && (a.lockedUntil() == null || a.lockedUntil().isBefore(now))
        );
    }
}
