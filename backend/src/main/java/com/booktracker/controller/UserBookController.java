package com.booktracker.controller;

import com.booktracker.model.UserBook;
import com.booktracker.service.UserBookService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/user-books")
public class UserBookController {

    private final UserBookService userBookService;

    public UserBookController(UserBookService userBookService) {
        this.userBookService = userBookService;
    }

    @GetMapping
    public ResponseEntity<List<UserBook>> getUserBooks(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        List<UserBook> books = userBookService.getUserBooks(principal.getName());
        return ResponseEntity.ok(books);
    }

    @GetMapping("/favorites")
    public ResponseEntity<List<UserBook>> getFavorites(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        List<UserBook> favorites = userBookService.getFavorites(principal.getName());
        return ResponseEntity.ok(favorites);
    }

    @PostMapping("/track")
    public ResponseEntity<UserBook> trackBook(Principal principal, @RequestBody UserBook trackingDto) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        try {
            UserBook updated = userBookService.trackBook(principal.getName(), trackingDto);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/track/{bookId}")
    public ResponseEntity<Void> untrackBook(Principal principal, @PathVariable String bookId) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        boolean removed = userBookService.untrackBook(principal.getName(), bookId);
        if (removed) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
