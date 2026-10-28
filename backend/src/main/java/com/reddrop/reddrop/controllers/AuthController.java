package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.auth.*;
import com.reddrop.reddrop.dtos.user.UserResponse;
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

import java.util.Map;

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
        response.addHeader(HttpHeaders.SET_COOKIE, authOutcome.getCookie().toString());
        return ResponseEntity.status(HttpStatus.CREATED).body(authOutcome.getBody());
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.login(request);
        if(authOutcome.getCookie() != null)
            response.addHeader(HttpHeaders.SET_COOKIE, authOutcome.getCookie().toString());
        return ResponseEntity.ok(authOutcome.getBody());
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        if (me == null)
            return ResponseEntity.noContent().build();
        return ResponseEntity.ok(userService.get(me.getId()));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response
    ) {
        var cookie = authService.logout(me == null ? null : me.getId());
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        return ResponseEntity.ok(Map.of("status", "signed-out"));
    }

    @PostMapping("/password")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> setPassword(
            @Valid @RequestBody SetPasswordRequest request,
            @AuthenticationPrincipal AuthenticatedUser me,
            HttpServletResponse response

    ) {
        ResponseCookie cookie = authService.setPassword(me.getId(), request);
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        return ResponseEntity.ok(Map.of("status", "password-updated"));
    }


    @PostMapping("/oauth/complete")
    public ResponseEntity<LoginResponse> complete(
            @Valid @RequestBody CompleteOAuthRegistrationRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.completeOAuthRegistration(request);
        response.addHeader(HttpHeaders.SET_COOKIE, authOutcome.getCookie().toString());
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
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        twoFactorService.confirmEnrollment(me.getId(), request.code());
        return ResponseEntity.ok(Map.of("status", "two-factor-enabled"));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<LoginResponse> verifyTwoFactor(
            @Valid @RequestBody TwoFactorVerifyRequest request,
            HttpServletResponse response
    ) {
        var authOutcome = authService.verifyTwoFactor(request);
        response.addHeader(HttpHeaders.SET_COOKIE, authOutcome.getCookie().toString());
        return ResponseEntity.ok(authOutcome.getBody());
    }

    @PostMapping("/2fa/disable")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> disableTwoFactor(
            @Valid @RequestBody TwoFactorDisableRequest request,
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        twoFactorService.disable(me.getId(), request.password(), request.code());
        return ResponseEntity.ok(Map.of("status", "two-factor-disabled"));
    }
}
