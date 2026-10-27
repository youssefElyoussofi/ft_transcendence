package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.auth.LoginRequest;
import com.reddrop.reddrop.dtos.auth.LoginResponse;
import com.reddrop.reddrop.dtos.auth.RegisterRequest;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.UnauthorizedException;
import com.reddrop.reddrop.security.AuthAttemptLimiter;
import com.reddrop.reddrop.security.AuthCookieFactory;
import com.reddrop.reddrop.security.JwtService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
public class AuthService {
    private final UserService userService;
    private final JwtService jwtService;
    private final AuthCookieFactory authCookieFactory;
    private final AuthAttemptLimiter authAttemptLimiter;

    @Transactional
    public AuthOutcome register(RegisterRequest request) {
        var user =  userService.createLocalUser(
                request.getEmail(),
                request.getPassword(),
                request.getName(),
                request.getDateOfBirth(),
                request.getCity(),
                request.getBloodType(),
                request.getPhoneNumber(),
                request.getPreferredLocale(),
                SystemRole.DONOR_USER
        );
        var accessToken = jwtService.issueSessionToken(user);
        var cookie = authCookieFactory.create(accessToken);
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)), cookie);
    }

    public AuthOutcome login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        var key = "login:" + email;
        authAttemptLimiter.checkNotLocked(key);
        var user = userService.findByEmail(email).orElse(null);
        if(!userService.passwordMatches(user, request.getPassword())) {
            authAttemptLimiter.recordFailure(key);
            throw new UnauthorizedException("INVALID_CREDENTIALS", "invalid credentials");
        }
        authAttemptLimiter.recordSuccess(key);
        LoginResponse loginResponse;
        ResponseCookie cookie;
        if (user.isTwoFactorEnabled()) {
            loginResponse = LoginResponse.twoFactorChallenge(jwtService.issueTwoFactorChallengeToken(user));
            cookie = null;
        } else {
            loginResponse = LoginResponse.completed(UserResponse.from(user));
            cookie = authCookieFactory.create(jwtService.issueSessionToken(user));
        }
        return new AuthOutcome(loginResponse, cookie);
    }

    @Getter
    @AllArgsConstructor
    public static class AuthOutcome {
        private LoginResponse body;
        private ResponseCookie cookie;
    }
}
