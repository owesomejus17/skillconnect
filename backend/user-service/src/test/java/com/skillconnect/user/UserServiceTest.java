package com.skillconnect.user;

import com.skillconnect.user.dto.LoginRequest;
import com.skillconnect.user.dto.RegisterRequest;
import com.skillconnect.user.dto.UserResponse;
import com.skillconnect.user.exception.EmailAlreadyExistsException;
import com.skillconnect.user.exception.InvalidCredentialsException;
import com.skillconnect.user.model.User;
import com.skillconnect.user.repository.UserRepository;
import com.skillconnect.user.service.UserService;
import com.skillconnect.user.util.PasswordUtil;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void register_shouldCreateStudent() {
        RegisterRequest request = new RegisterRequest("Ankit", "Ankit@Gmail.com", "secret123");
        when(userRepository.existsByEmail("ankit@gmail.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User saved = invocation.getArgument(0);
            saved.setId(1L);
            return saved;
        });

        UserResponse response = userService.register(request);

        assertEquals(1L, response.getId());
        assertEquals("ankit@gmail.com", response.getEmail());
        assertEquals("STUDENT", response.getRole());
    }

    @Test
    void register_shouldFail_whenEmailAlreadyExists() {
        RegisterRequest request = new RegisterRequest("Ankit", "ankit@gmail.com", "secret123");
        when(userRepository.existsByEmail("ankit@gmail.com")).thenReturn(true);

        assertThrows(EmailAlreadyExistsException.class, () -> userService.register(request));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void login_shouldSucceed_withCorrectPassword() {
        User user = new User("Ankit", "ankit@gmail.com", PasswordUtil.hash("secret123"), "STUDENT");
        user.setId(1L);
        when(userRepository.findByEmail("ankit@gmail.com")).thenReturn(Optional.of(user));

        UserResponse response = userService.login(new LoginRequest("ankit@gmail.com", "secret123"));

        assertEquals("Ankit", response.getName());
        assertEquals("STUDENT", response.getRole());
    }

    @Test
    void login_shouldFail_withWrongPassword() {
        User user = new User("Ankit", "ankit@gmail.com", PasswordUtil.hash("secret123"), "STUDENT");
        when(userRepository.findByEmail("ankit@gmail.com")).thenReturn(Optional.of(user));

        assertThrows(InvalidCredentialsException.class,
                () -> userService.login(new LoginRequest("ankit@gmail.com", "wrongpass")));
    }

    @Test
    void login_shouldFail_whenUserNotFound() {
        when(userRepository.findByEmail("nobody@gmail.com")).thenReturn(Optional.empty());

        assertThrows(InvalidCredentialsException.class,
                () -> userService.login(new LoginRequest("nobody@gmail.com", "secret123")));
    }
}
