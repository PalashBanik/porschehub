package com.porschehub.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Simple fixed-window limiter for login/register (brute-force protection).
 * In-memory, so it is per server instance. A Redis-backed version can replace it when you scale out.
 */
public class RateLimitFilter extends OncePerRequestFilter {
    private static final long WINDOW_MS = 60_000;
    private final int maxPerWindow;
    private final Map<String, long[]> hits = new ConcurrentHashMap<>(); // ip -> {windowStart, count}

    public RateLimitFilter(int maxPerWindow) {
        this.maxPerWindow = maxPerWindow;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String p = request.getRequestURI();
        return !(p.equals("/api/auth/login") || p.equals("/api/auth/register"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        long now = System.currentTimeMillis();
        if (hits.size() > 10_000) hits.clear(); // crude memory guard
        long[] slot = hits.compute(clientIp(request), (k, v) -> {
            if (v == null || now - v[0] >= WINDOW_MS) return new long[]{now, 1};
            v[1]++;
            return v;
        });
        if (slot[1] > maxPerWindow) {
            response.setStatus(429);
            response.setHeader("Retry-After", "60");
            response.setContentType("application/json");
            response.getWriter().write("{\"status\":429,\"message\":\"Too many attempts. Please wait a minute and try again.\"}");
            return;
        }
        chain.doFilter(request, response);
    }

    private String clientIp(HttpServletRequest request) {
        String fwd = request.getHeader("X-Forwarded-For"); // set by hosting proxies such as Railway
        if (fwd != null && !fwd.isBlank()) return fwd.split(",")[0].trim();
        return request.getRemoteAddr();
    }
}
