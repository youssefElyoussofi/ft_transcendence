package com.reddrop.reddrop.security;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.config.RedDropProperties;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.WebUtils;

import java.io.IOException;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class JwtCookieAuthenticationFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final RedDropProperties redDropProperties;

    private static boolean allowedBeforeEnrollment(HttpServletRequest request) {
        String path = request.getRequestURI();
        return !path.startsWith(ApiPaths.ROOT + "/") || path.startsWith(ApiPaths.V1 + "/auth/");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        if (SecurityContextHolder.getContext().getAuthentication() != null) {
            filterChain.doFilter(request, response);
            return;
        }
        Cookie cookie = WebUtils.getCookie(request, redDropProperties.getCookieName());
        String token = (cookie != null) ? cookie.getValue() : null;
        var claim = jwtService.parseWithScope(token, JwtService.SESSION);
        var role = (claim == null) ? null : jwtService.role(claim);
        var hold = (claim == null) ? null : jwtService.twoFactorHold(claim);

        if (claim == null || role == null || hold == null) {
            filterChain.doFilter(request, response);
            return;
        }

        UUID userId;
        try {
            userId = UUID.fromString(claim.getSubject());
        } catch (IllegalArgumentException | NullPointerException e) {
            filterChain.doFilter(request, response);
            return;
        }

        var principal = new AuthenticatedUser(
                userId,
                claim.get(JwtService.CLAIM_EMAIL, String.class),
                role,
                hold
        );

//        if (principal.isTwoFactorEnrollmentRequired() && !allowedBeforeEnrollment(request)) {
//            refuseUntilEnrolled(response);
//            return;
//        }

        var authentication = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
        authentication.setDetails(
                new WebAuthenticationDetailsSource().buildDetails(request)
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        filterChain.doFilter(request, response);
    }

    private void refuseUntilEnrolled(HttpServletResponse response) throws IOException {
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.getWriter().write("{\"status\":403,\"code\":\"TWO_FACTOR_ENROLLMENT_REQUIRED\","
                + "\"message\":\"Turn on two-step verification to continue\"}");
    }
}
