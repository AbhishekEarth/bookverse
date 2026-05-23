package com.booktracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserBook {
    private String id; // Unique tracker entry ID
    private String username; // Owner of this tracking entry
    private String bookId; // Google Books ID
    private String title;
    private List<String> authors;
    private String coverUrl;
    private String status; // "WANT_TO_READ", "READING", "COMPLETED"
    private int currentPage;
    private int totalPages;
    private boolean favorite;
    private int rating; // 1-5 stars
    private String notes;
    private LocalDateTime lastUpdated;
}
