package com.reddrop.reddrop.security;

import com.reddrop.reddrop.config.RedDropProperties;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;


@Component
@RequiredArgsConstructor
public class OAuth2AuthenticationFailureHandler implements AuthenticationFailureHandler {

    private static final Logger log =
            LoggerFactory.getLogger(OAuth2AuthenticationFailureHandler.class);
    private final RedDropProperties redDropProperties;


    @Override
    public void onAuthenticationFailure(HttpServletRequest request, HttpServletResponse response, AuthenticationException exception) throws IOException, ServletException {
        log.warn("OAuth2 login failed: {}", exception.getMessage());
        response.sendRedirect(redDropProperties.getFrontendBaseUrl() + "/auth/oauth/callback?status=error&code=OAUTH_FAILED");
    }
}
