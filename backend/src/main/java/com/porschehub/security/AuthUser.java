package com.porschehub.security;

/** The logged-in user, taken from the JWT. Available in controllers via @AuthenticationPrincipal. */
public record AuthUser(Long id, String email) {}
