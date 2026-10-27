package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.auth.LoginRequest;
import com.reddrop.reddrop.dtos.auth.LoginResponse;
import com.reddrop.reddrop.dtos.auth.RegisterRequest;
import com.reddrop.reddrop.services.AuthService;
import com.reddrop.reddrop.services.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiPaths.V1 + "/auth")
@AllArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final UserService userService;
//    private final TwoFactorService twoFactorService;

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
}
