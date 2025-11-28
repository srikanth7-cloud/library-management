package com.klu.library.controller;

import com.klu.library.entity.User;
import com.klu.library.repository.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/library_db") // base path
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/users") // full path: /library_db/users
    public List<User> getAllUsers() {
        return userRepository.findAll(); // returns JSON array of users
    }
}