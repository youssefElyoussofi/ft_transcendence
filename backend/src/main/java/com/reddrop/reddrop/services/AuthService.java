package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.auth.*;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AuthProvider;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.UnauthorizedException;
import com.reddrop.reddrop.security.AuthAttemptLimiter;
import com.reddrop.reddrop.security.AuthCookieFactory;
import com.reddrop.reddrop.security.JwtService;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class AuthService {
    private final UserService userService;
    private final JwtService jwtService;
    private final AuthCookieFactory authCookieFactory;
    private final AuthAttemptLimiter authAttemptLimiter;
    private final AccountService accountService;
    private final TwoFactorService twoFactorService;

    public List<ResponseCookie> signIn(User user) {
        return List.of(
                authCookieFactory.accessCookie(jwtService.issueAccessToken(user)),
                authCookieFactory.refreshCookie(jwtService.issueRefreshToken(user))
        );
    }

    @Transactional
    public AuthOutcome register(RegisterRequest request) {
        var user =  userService.createLocalUser(
                request.email(),
                request.password(),
                request.name(),
                request.dateOfBirth(),
                request.city(),
                request.bloodType(),
                request.phoneNumber(),
                request.preferredLocale(),
                SystemRole.DONOR_USER
        );
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)), signIn(user));
    }

    public AuthOutcome login(LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        var key = "login:" + email;
        authAttemptLimiter.checkNotLocked(key);
        var user = userService.findByEmail(email).orElse(null);
        if(!userService.passwordMatches(user, request.password())) {
            authAttemptLimiter.recordFailure(key);
            throw new UnauthorizedException("INVALID_CREDENTIALS", "invalid credentials");
        }
        authAttemptLimiter.recordSuccess(key);
        LoginResponse loginResponse;
        List<ResponseCookie> cookie;
        if (user.isTwoFactorEnabled()) {
            loginResponse = LoginResponse.twoFactorChallenge(jwtService.issueTwoFactorChallengeToken(user));
            cookie = List.of();
        } else {
            loginResponse = LoginResponse.completed(UserResponse.from(user));
            cookie = signIn(user);
        }
        return new AuthOutcome(loginResponse, cookie);
    }

    public List<ResponseCookie> logout() {
        return List.of(authCookieFactory.expireAccess(), authCookieFactory.expireRefresh());
    }

    ///was discussing with Claude that in this task we queried the user 3 times from
    /// the database : the explanation was the user is still managed by the
    /// persistence context so the second and the third queries will not fire,
    /// we get them from the persistent context
    @Transactional
    public void setPassword(UUID userId, SetPasswordRequest request) {
        var user = userService.getEntity(userId);
        if (user.getPassword() != null) {
            var currentPassword = request.currentPassword();
            if(currentPassword == null || currentPassword.isBlank())
                throw new BadRequestException("CURRENT_PASSWORD_REQUIRED", "Enter your current password");
            if(!userService.passwordMatches(user, currentPassword))
                throw new BadRequestException("INVALID_CREDENTIALS", "Wrong password!");
        }
        userService.setPassword(userId, request.newPassword());
    }


    @Transactional
    public void linkAccount(User user, String provider, String providerAccountId) {
        var authProvider = AuthProvider.fromCode(provider);
        var account = accountService.findByProvider(authProvider, providerAccountId).orElse(null);
        if (account == null){
            accountService.create(user, authProvider, providerAccountId);
        }
        else if (!account.getUser().getId().equals(user.getId())) {
            throw new ConflictException("ACCOUNT_ALREADY_LINKED",
                    "This Google/42 account is already linked to another account");
        }
    }

    @Transactional
    public AuthOutcome completeOAuthRegistration(CompleteOAuthRegistrationRequest request) {
        var oauthRegistration = jwtService.readOAuthRegistration(request.registrationToken());
        if(oauthRegistration == null) {
            throw new UnauthorizedException("OAUTH_REGISTRATION_EXPIRED", "registration expired try again!");
        }
        var provider = oauthRegistration.provider();
        var providerAccountId = oauthRegistration.providerAccountId();
        var account = accountService.findByProvider(AuthProvider.fromCode(provider), providerAccountId);
        if (account.isPresent()) {
            throw new ConflictException("ACCOUNT_ALREADY_LINKED", "This Google/42 account is already linked to a RedDrop account");
        }
        var email = oauthRegistration.email();
        if(email == null || email.isBlank())
            throw new BadRequestException("OAUTH_EMAIL_MISSING", "Your Google/42 account has no e-mail address");
        var user = userService.createLocalUser(
                email,
                null,
                request.name(),
                request.dateOfBirth(),
                request.city(),
                request.bloodType(),
                request.phoneNumber(),
                request.preferredLocale(),
                SystemRole.DONOR_USER
        );
        linkAccount(user, provider, providerAccountId);
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)), signIn(user));
    }

    @Transactional
    public AuthOutcome verifyTwoFactor(TwoFactorVerifyRequest request) {
        var claims = jwtService.parseWithScope(request.challengeToken(), JwtService.TWO_FA);
        if(claims == null)
            throw new UnauthorizedException("TWO_FACTOR_CHALLENGE_EXPIRED", "login attempt expired, please sign in again");
        var user = userService.getEntity(UUID.fromString(claims.getSubject()));
        var key = "2fa:" + user.getId();
        authAttemptLimiter.checkNotLocked(key);
        if(!twoFactorService.verify(user, request.code())) {
            authAttemptLimiter.recordFailure(key);
            throw new UnauthorizedException("TWO_FACTOR_INVALID_CODE", "code is not valid");
        }
        authAttemptLimiter.recordSuccess(key);
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)), signIn(user));
    }

    @Transactional(readOnly = true)
    public AuthOutcome refresh(String refreshToken) {
        var claims = jwtService.parseWithScope(refreshToken, JwtService.REFRESH);
        if(claims == null)
            throw new UnauthorizedException("REFRESH_INVALID", "Your session has expired, please sign in again");
        UUID userId;
        try {
            userId = UUID.fromString(claims.getSubject());
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new UnauthorizedException("REFRESH_INVALID", "Your session has expired, please sign in again");
        }
        var user = userService.findById(userId).orElseThrow(() ->
                new UnauthorizedException("REFRESH_INVALID", "Your session has expired, please sign in again"));
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)),
                List.of(authCookieFactory.accessCookie(jwtService.issueAccessToken(user))));
    }

    @Transactional(readOnly = true)
    public ResponseCookie reissueAccess(UUID userId) {
        return authCookieFactory.accessCookie(jwtService.issueAccessToken(userService.getEntity(userId)));
    }

    @Getter
    @AllArgsConstructor
    public static class AuthOutcome {
        private LoginResponse body;
        private List<ResponseCookie> cookies;
    }
}
