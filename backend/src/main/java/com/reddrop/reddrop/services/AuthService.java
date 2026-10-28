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

    public ResponseCookie logout(UUID userId) {
        if(userId != null)
            userService.revokeSessions(userId);
        return authCookieFactory.expire();
    }

    ///was discussing with Claude that in this task we queried the user 3 times from
    /// the database : the explanation was the user is still managed by the
    /// persistence context so the second and the third queries will not fire,
    /// we get them from the persistent context
    @Transactional
    public ResponseCookie setPassword(UUID userId, SetPasswordRequest request) {
        var user = userService.getEntity(userId);
        if (user.getPassword() != null) {
            var currentPassword = request.getCurrentPassword();
            if(currentPassword == null || currentPassword.isBlank())
                throw new BadRequestException("CURRENT_PASSWORD_REQUIRED", "Enter your current password");
            if(!userService.passwordMatches(user, currentPassword))
                throw new BadRequestException("INVALID_CREDENTIALS", "Wrong password!");
        }
        userService.setPassword(userId, request.getNewPassword());
        user = userService.getEntity(userId);
        return authCookieFactory.create(jwtService.issueSessionToken(user));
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
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)),
                authCookieFactory.create(jwtService.issueSessionToken(user)));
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
        return new AuthOutcome(LoginResponse.completed(UserResponse.from(user)),
                authCookieFactory.create(jwtService.issueSessionToken(user)));
    }

    @Getter
    @AllArgsConstructor
    public static class AuthOutcome {
        private LoginResponse body;
        private ResponseCookie cookie;
    }
}
