package com.reddrop.reddrop.config;


import com.reddrop.reddrop.security.JwtCookieAuthenticationFilter;
import com.reddrop.reddrop.security.OAuth2AuthenticationFailureHandler;
import com.reddrop.reddrop.security.OAuth2AuthenticationSuccessHandler;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }


    @Bean
    public SecurityFilterChain securityFilterChain(
            JwtCookieAuthenticationFilter jwtCookieAuthenticationFilter,
            CorsConfigurationSource corsConfigurationSource,
            OAuth2AuthenticationFailureHandler failureHandler,
            OAuth2AuthenticationSuccessHandler successHandler,
            HttpSecurity http
    ) throws Exception {
        http
                .cors(cors ->cors.configurationSource(corsConfigurationSource))
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(c ->
                        c.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .logout(AbstractHttpConfigurer::disable)

                .authorizeHttpRequests(c -> c
//                        .requestMatchers("/oauth2/**").permitAll()
                        .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/register").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/login").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/oauth/complete").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/2fa/verify").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/me").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/refresh").permitAll()
                        .requestMatchers(ApiPaths.V1 + "/auth/logout").permitAll()
                        .requestMatchers(HttpMethod.GET, ApiPaths.V1 + "/centers/my").authenticated()
                        .requestMatchers(HttpMethod.GET, ApiPaths.V1 + "/centers", ApiPaths.V1 + "/centers/*").permitAll()
                        .requestMatchers(HttpMethod.GET, ApiPaths.V1 + "/centers/*/stock").permitAll()
                        .requestMatchers("/actuator/health", "/actuator/health/**", "/actuator/info", "/actuator/prometheus").permitAll()
                        .requestMatchers("/ws/**").permitAll()
                        .anyRequest().authenticated()
                )
                .oauth2Login(oauth ->
                        oauth.successHandler(successHandler).failureHandler(failureHandler))
                .addFilterBefore(jwtCookieAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .exceptionHandling(c -> {
                            c.authenticationEntryPoint((request, response, authException) -> {
                                // Return JSON 401 instead of redirecting to a login page: the
                                // client here is always the React app, never a browser form.
                                response.setStatus(401);
                                response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                                response.getWriter().write(
                                        "{\"status\":401,\"code\":\"UNAUTHENTICATED\","
                                                + "\"message\":\"Authentication required\"}");
                            });
                            c.accessDeniedHandler((request, response, deniedException) -> {
                                response.setStatus(403);
                                response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                                response.getWriter().write(
                                        "{\"status\":403,\"code\":\"ACCESS_DENIED\","
                                                + "\"message\":\"You are not allowed to do this\"}");
                            });
                        }
                );
        return http.build();
    }
}
