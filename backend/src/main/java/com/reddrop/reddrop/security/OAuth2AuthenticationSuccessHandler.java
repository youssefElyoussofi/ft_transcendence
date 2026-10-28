package com.reddrop.reddrop.security;


import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AuthProvider;
import com.reddrop.reddrop.services.AccountService;
import com.reddrop.reddrop.services.AuthService;
import com.reddrop.reddrop.services.UserService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;


@Component
@AllArgsConstructor
public class OAuth2AuthenticationSuccessHandler implements AuthenticationSuccessHandler {

    private final RedDropProperties redDropProperties;
    private final AccountService accountService;
    private final UserService userService;
    private final AuthService authService;
    private final JwtService jwtService;
    private final AuthCookieFactory authCookieFactory;


    @Override
    @Transactional
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        var oAuth2Authentication = (OAuth2AuthenticationToken) authentication;
        var provider = oAuth2Authentication.getAuthorizedClientRegistrationId();
        var oAuth2user = oAuth2Authentication.getPrincipal();
        var providerProfile = ProviderProfile.from(provider, oAuth2user);

        var providerAccountId = providerProfile.providerAccountId();
        if (providerAccountId == null || providerAccountId.isBlank()) {
            redirectWithError(response, "OAUTH_NO_ACCOUNT_ID");
            return;
        }

        var account = accountService.findByProvider(AuthProvider.fromCode(provider), providerAccountId).orElse(null);
        if (account != null) {
            loginAndRedirect(response, account.getUser());
            return;
        }

        var email = providerProfile.email();
        boolean hasEmail = email != null && !email.isBlank();
        if (hasEmail && !providerProfile.emailVerified()) {
            redirectWithError(response, "OAUTH_EMAIL_NOT_VERIFIED");
            return;
        }

        if (hasEmail) {
            var user = userService.findByEmail(email).orElse(null);
            if (user != null) {
                authService.linkAccount(user, provider, providerAccountId);
                loginAndRedirect(response, user);
                return;
            }
        }

        var oAuthRegistrationToken = jwtService.issueOAuthRegistrationToken(
                provider,
                providerAccountId,
                email,
                providerProfile.name()
        );

        redirectWithCompleteProfile(response, oAuthRegistrationToken, providerProfile);
    }

    private void loginAndRedirect(HttpServletResponse response, User user) throws IOException {
        if (user.isTwoFactorEnabled()) {
            response.sendRedirect(redDropProperties.getFrontendBaseUrl() + "/auth/oauth/callback?status=two-factor&challenge=" + jwtService.issueTwoFactorChallengeToken(user));
            return;
        }
        response.addHeader(HttpHeaders.SET_COOKIE,
                authCookieFactory.create(jwtService.issueSessionToken(user)).toString());
        response.sendRedirect(redDropProperties.getFrontendBaseUrl() + "/auth/oauth/callback?status=ok");
    }

    private void redirectWithCompleteProfile(HttpServletResponse response, String token, ProviderProfile providerProfile) throws IOException {

        String redirectUrl = UriComponentsBuilder
                .fromUriString(redDropProperties.getFrontendBaseUrl() + "/auth/oauth/callback")
                .queryParam("status", "complete-profile")
                .queryParam("token", token)
                .queryParam("email", encode(providerProfile.email()))
                .queryParam("name", encode(providerProfile.name()))
                .build(true)
                .toUriString();

        response.sendRedirect(redirectUrl);
    }

    private void redirectWithError(HttpServletResponse response, String code) throws IOException {
        response.sendRedirect(redDropProperties.getFrontendBaseUrl()
                + "/auth/oauth/callback?status=error&code=" + code);
    }

    private static String encode(String value) {
        return value == null ? "" : URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}
