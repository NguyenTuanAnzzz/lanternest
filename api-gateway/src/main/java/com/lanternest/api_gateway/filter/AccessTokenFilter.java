package com.lanternest.api_gateway;   // giữ dòng package IntelliJ tạo cho bạn, nếu khác

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletRequestWrapper;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Enumeration;
import java.util.List;

@Component
public class AccessTokenFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        chain.doFilter(new BearerRequest(request, findToken(request)), response);
    }

    // Tìm access token trong cookie
    private String findToken(HttpServletRequest request) {
        // Đăng nhập, làm mới, đăng xuất không cần access token
        if (request.getRequestURI().startsWith("/api/auth/") || request.getCookies() == null) {
            return null;
        }
        for (Cookie c : request.getCookies()) {
            if (c.getName().equals("access_token")) {
                return c.getValue();
            }
        }
        return null;
    }

    // Bọc request lại để thay header Authorization
    private static class BearerRequest extends HttpServletRequestWrapper {
        private final String token;

        BearerRequest(HttpServletRequest request, String token) {
            super(request);
            this.token = token;
        }

        @Override
        public String getHeader(String name) {
            if (!name.equalsIgnoreCase("Authorization")) {
                return super.getHeader(name);
            }
            return token == null ? null : "Bearer " + token;
        }

        @Override
        public Enumeration<String> getHeaders(String name) {
            if (!name.equalsIgnoreCase("Authorization")) {
                return super.getHeaders(name);
            }
            List<String> values = token == null ? List.of() : List.of("Bearer " + token);
            return Collections.enumeration(values);
        }

        @Override
        public Enumeration<String> getHeaderNames() {
            List<String> names = new ArrayList<>(Collections.list(super.getHeaderNames()));
            names.removeIf(n -> n.equalsIgnoreCase("Authorization"));
            if (token != null) {
                names.add("Authorization");
            }
            return Collections.enumeration(names);
        }
    }
}