package com.skillconnect.user.config;

import com.skillconnect.user.model.User;
import com.skillconnect.user.repository.UserRepository;
import com.skillconnect.user.util.PasswordUtil;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Creates a default admin account when the service starts (only if it does not exist yet).
 * Email: admin@skillconnect.com  Password: admin123
 */
@Component
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;

    public DataLoader(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        String adminEmail = "admin@skillconnect.com";
        if (!userRepository.existsByEmail(adminEmail)) {
            User admin = new User("Admin", adminEmail, PasswordUtil.hash("admin123"), "ADMIN");
            userRepository.save(admin);
            System.out.println("Default admin account created: " + adminEmail);
        }
    }
}
