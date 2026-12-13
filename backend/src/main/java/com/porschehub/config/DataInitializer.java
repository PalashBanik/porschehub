package com.porschehub.config;

import com.porschehub.domain.Role;
import com.porschehub.domain.User;
import com.porschehub.repo.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Creates the first admin account on startup if it does not exist yet. */
@Component
public class DataInitializer implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final String email;
    private final String password;
    private final String displayName;

    public DataInitializer(UserRepository users, PasswordEncoder encoder,
                           @Value("${app.admin.email}") String email,
                           @Value("${app.admin.password}") String password,
                           @Value("${app.admin.display-name}") String displayName) {
        this.users = users;
        this.encoder = encoder;
        this.email = email.trim().toLowerCase();
        this.password = password;
        this.displayName = displayName;
    }

    @Override
    public void run(String... args) {
        if (users.existsByEmail(email)) return;
        User admin = new User();
        admin.setEmail(email);
        admin.setDisplayName(displayName);
        admin.setPasswordHash(encoder.encode(password));
        admin.setRole(Role.ADMIN);
        users.save(admin);
        log.warn("Created admin account '{}'. Change ADMIN_PASSWORD before deploying!", email);
    }
}
