package com.example.BusTopia.CorsConfig;

import com.example.BusTopia.Repository.UserRepository;
import com.example.BusTopia.Tables.UserEntity;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;

@Configuration
public class SecurityConfig {

    @Autowired
    private UserRepository userRepository;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/h2/**").permitAll()  // ✅ allow H2 console
                        .requestMatchers("/api/auth/**").permitAll()  // ✅ allow your API endpoints
                        .anyRequest().permitAll()               // everything else is open
                )
                .csrf(csrf -> csrf
                        .ignoringRequestMatchers("/h2/**", "/api/auth/**")  // ✅ disable CSRF for API endpoints
                )
                .headers(headers -> headers
                        .frameOptions(frame -> frame.sameOrigin()) // ✅ allow iframes from same origin
                )
                .formLogin(form -> form.disable())
                .oauth2Login(oauth -> oauth
                        .successHandler(oauthSuccessHandler())
                );

        return http.build();
    }

    @Bean
    public AuthenticationSuccessHandler oauthSuccessHandler() {
        return (request, response, authentication) -> {
            String email = null, name = null;

            if (authentication instanceof OAuth2AuthenticationToken token) {
                var principal = token.getPrincipal();
                if (principal instanceof OidcUser oidc) {
                    email = oidc.getEmail();
                    name  = oidc.getFullName() != null ? oidc.getFullName() : oidc.getGivenName();
                } else {
                    email = String.valueOf(principal.getAttributes().get("email"));
                    name  = String.valueOf(principal.getAttributes().getOrDefault("name",""));
                }
            }

            HttpSession session = request.getSession(true);

            UserEntity user = null;
            if(userRepository.findByEmail(email).isEmpty()){
                 user = UserEntity.builder().
                        email(email).name(name).build();
                 user = userRepository.save(user);
            }else{
                user = userRepository.findByEmail(email).get();
            }

            session.setAttribute("userId", user.getId());
            session.setAttribute("email", email);
            session.setAttribute("name",  name);

            response.sendRedirect("http://localhost:5173/oauth/callback");
        };
    }
}
