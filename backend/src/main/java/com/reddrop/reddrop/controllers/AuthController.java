package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.auth.*;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.exceptions.UnauthorizedException;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.AuthService;
import com.reddrop.reddrop.services.TwoFactorService;
import com.reddrop.reddrop.services.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.Map;

import static org.springframework.http.ResponseEntity.noContent;

@RestController
@RequestMapping(ApiPaths.V1 + "/auth")
@AllArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final UserService userService;
    private final TwoFactorService twoFactorService;

    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(
            @Valid @RequestBody RegisterRequest request,
            HttpServletResponse response
    ) {

        var authOutcome = authService.register(request);
        addCookies(response, authOutcome.getCookies());
        return ResponseEntity.status(HttpStatus.CREATED).body(authOutcome.getBody());
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.login(request);
        addCookies(response, authOutcome.getCookies());
        return ResponseEntity.ok(authOutcome.getBody());
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        if (me == null)
            return noContent().build();
        return userService.findById(me.getId())
                .map(user -> ResponseEntity.ok(UserResponse.from(user)))
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response
    ) {
        addCookies(response, authService.logout());
        return ResponseEntity.ok(Map.of("status", "signed-out"));
    }

    @PostMapping("/password")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> setPassword(
            @Valid @RequestBody SetPasswordRequest request,
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response

    ) {
        authService.setPassword(me.getId(), request);
        return ResponseEntity.ok(Map.of("status", "password-updated"));
    }

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refresh(
            @CookieValue(name = "${reddrop.refreshCookieName:refreshToken}", required = false) String refreshToken,
            HttpServletResponse response,
            RedirectAttributes redirectAttributes) {
        try {
            var authOutcome = authService.refresh(refreshToken);
            addCookies(response, authOutcome.getCookies());
            return ResponseEntity.ok(authOutcome.getBody());
        } catch (UnauthorizedException e) {
            addCookies(response, authService.logout());
            throw e;
        }
    }

    @PostMapping("/oauth/complete")
    public ResponseEntity<LoginResponse> complete(
            @Valid @RequestBody CompleteOAuthRegistrationRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.completeOAuthRegistration(request);
        addCookies(response, authOutcome.getCookies());
        return ResponseEntity.status(HttpStatus.CREATED).body(authOutcome.getBody());
    }

    @PostMapping("/2fa/setup")
    @PreAuthorize("isAuthenticated()")
    public TwoFactorSetupResponse startTwoFactorEnrollment(
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        return twoFactorService.startEnrollment(me.getId());
    }

    @PostMapping("/2fa/enable")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> enableTwoFactor(
            @Valid @RequestBody TwoFactorEnableRequest request,
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response
    ) {
        twoFactorService.confirmEnrollment(me.getId(), request.code());
        addCookies(response, List.of(authService.reissueAccess(me.getId())));
        return ResponseEntity.ok(Map.of("status", "two-factor-enabled"));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<LoginResponse> verifyTwoFactor(
            @Valid @RequestBody TwoFactorVerifyRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.verifyTwoFactor(request);
        addCookies(response, authOutcome.getCookies());
        return ResponseEntity.ok(authOutcome.getBody());
    }

    @PostMapping("/2fa/disable")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> disableTwoFactor(
            @Valid @RequestBody TwoFactorDisableRequest request,
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response
    ) {
        twoFactorService.disable(me.getId(), request.password(), request.code());
        addCookies(response, List.of(authService.reissueAccess(me.getId())));
        return ResponseEntity.ok(Map.of("status", "two-factor-disabled"));
    }

    private static void addCookies(HttpServletResponse response, List<ResponseCookie> cookies) {
        cookies.forEach(cookie -> response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString()));
    }
}
