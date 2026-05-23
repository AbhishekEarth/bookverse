package com.booktracker.service;

import com.booktracker.model.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserService {
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final PasswordEncoder passwordEncoder;

    public UserService(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
        
        // Add a default user for testing convenience: credentials: user / password
        User demoUser = new User(
            UUID.randomUUID().toString(),
            "user",
            passwordEncoder.encode("password"),
            "user@example.com"
        );
        users.put(demoUser.getUsername().toLowerCase(), demoUser);
    }

    public synchronized User registerUser(User user) {
        if (user.getUsername() == null || user.getUsername().isBlank()) {
            throw new IllegalArgumentException("Username cannot be empty");
        }
        if (users.containsKey(user.getUsername().toLowerCase())) {
            throw new IllegalArgumentException("Username already exists");
        }
        user.setId(UUID.randomUUID().toString());
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        users.put(user.getUsername().toLowerCase(), user);
        return user;
    }

    public User findByUsername(String username) {
        if (username == null) return null;
        return users.get(username.toLowerCase());
    }

    public boolean validateUserCredentials(String username, String password) {
        User user = findByUsername(username);
        if (user == null) {
            return false;
        }
        return passwordEncoder.matches(password, user.getPassword());
    }
}
