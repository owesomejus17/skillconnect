package com.skillconnect.user.service;

import com.skillconnect.user.dto.LoginRequest;
import com.skillconnect.user.dto.RegisterRequest;
import com.skillconnect.user.dto.UserResponse;
import com.skillconnect.user.exception.EmailAlreadyExistsException;
import com.skillconnect.user.exception.InvalidCredentialsException;
import com.skillconnect.user.model.User;
import com.skillconnect.user.repository.UserRepository;
import com.skillconnect.user.util.PasswordUtil;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // new users always register as STUDENT
    public UserResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        User user = new User(
                request.getName().trim(),
                email,
                PasswordUtil.hash(request.getPassword()),
                "STUDENT"
        );
        User savedUser = userRepository.save(user);
        return toResponse(savedUser);
    }

    public UserResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!user.getPassword().equals(PasswordUtil.hash(request.getPassword()))) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        return toResponse(user);
    }

    private UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }
}
