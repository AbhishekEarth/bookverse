package com.booktracker.service;

import com.booktracker.model.UserBook;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class UserBookService {
    private final Map<String, List<UserBook>> userBooksStorage = new ConcurrentHashMap<>();

    public List<UserBook> getUserBooks(String username) {
        if (username == null) return new ArrayList<>();
        return userBooksStorage.getOrDefault(username.toLowerCase(), new ArrayList<>());
    }

    public List<UserBook> getFavorites(String username) {
        return getUserBooks(username).stream()
                .filter(UserBook::isFavorite)
                .collect(Collectors.toList());
    }

    public synchronized UserBook trackBook(String username, UserBook trackingDto) {
        if (username == null || trackingDto.getBookId() == null) {
            throw new IllegalArgumentException("Username and Book ID are required");
        }

        String lowerUser = username.toLowerCase();
        List<UserBook> books = userBooksStorage.computeIfAbsent(lowerUser, k -> new ArrayList<>());

        // Check if book is already tracked
        UserBook existingBook = books.stream()
                .filter(b -> b.getBookId().equals(trackingDto.getBookId()))
                .findFirst()
                .orElse(null);

        if (existingBook != null) {
            // Update fields
            if (trackingDto.getStatus() != null) {
                existingBook.setStatus(trackingDto.getStatus());
            }
            existingBook.setCurrentPage(trackingDto.getCurrentPage());
            if (trackingDto.getTotalPages() > 0) {
                existingBook.setTotalPages(trackingDto.getTotalPages());
            }
            existingBook.setFavorite(trackingDto.isFavorite());
            existingBook.setRating(trackingDto.getRating());
            if (trackingDto.getNotes() != null) {
                existingBook.setNotes(trackingDto.getNotes());
            }
            // Auto complete if progress reaches 100%
            if (existingBook.getTotalPages() > 0 && existingBook.getCurrentPage() >= existingBook.getTotalPages()) {
                existingBook.setStatus("COMPLETED");
                existingBook.setCurrentPage(existingBook.getTotalPages());
            }
            existingBook.setLastUpdated(LocalDateTime.now());
            return existingBook;
        } else {
            // Create a new tracking entry
            UserBook newBook = UserBook.builder()
                    .id(UUID.randomUUID().toString())
                    .username(lowerUser)
                    .bookId(trackingDto.getBookId())
                    .title(trackingDto.getTitle())
                    .authors(trackingDto.getAuthors())
                    .coverUrl(trackingDto.getCoverUrl())
                    .status(trackingDto.getStatus() != null ? trackingDto.getStatus() : "WANT_TO_READ")
                    .currentPage(trackingDto.getCurrentPage())
                    .totalPages(trackingDto.getTotalPages())
                    .favorite(trackingDto.isFavorite())
                    .rating(trackingDto.getRating())
                    .notes(trackingDto.getNotes())
                    .lastUpdated(LocalDateTime.now())
                    .build();

            // Auto complete if progress reaches 100%
            if (newBook.getTotalPages() > 0 && newBook.getCurrentPage() >= newBook.getTotalPages()) {
                newBook.setStatus("COMPLETED");
                newBook.setCurrentPage(newBook.getTotalPages());
            }

            books.add(newBook);
            return newBook;
        }
    }

    public synchronized boolean untrackBook(String username, String bookId) {
        if (username == null || bookId == null) return false;
        String lowerUser = username.toLowerCase();
        List<UserBook> books = userBooksStorage.get(lowerUser);
        if (books == null) return false;

        return books.removeIf(b -> b.getBookId().equals(bookId));
    }
}
