package com.reddrop.reddrop.config;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

@Component
@ConfigurationProperties(prefix="reddrop")
@Getter
@Setter
@Validated
public class RedDropProperties {
    @NotBlank
    @Size(min = 32)
    private String secret;

    @Min(1)
    private int accessTokenExpirationMinutes = 15;

    @Min(1)
    private int refreshTokenExpirationDays = 7;

    @Min(2)
    private int twoFactorExpirationMinutes = 5;

    @NotBlank
    private String refreshCookieName = "refreshToken";

    @NotBlank
    private String cookieName = "accessToken";

    private boolean cookieSecure = true;

    @Min(1)
    private int maxAuthAttempts = 5;

    @Min(3)
    private int authLockMinutes = 15;

    @NotBlank
    private String frontendBaseUrl = "https://localhost";

    @Min(3)
    private int oauthRegistrationExpirationMinutes = 15;

    @Min(1)
    private int cooldownDays = 90;

    @Min(0)
    private int cancellationCutoffHours	= 2;

    @NotBlank
    private String mailFrom = "no-reply@reddrop.ma";

    private boolean seedEnabled = true;
}
