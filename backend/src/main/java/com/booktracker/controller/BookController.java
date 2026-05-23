package com.booktracker.controller;

import com.booktracker.model.BookDetail;
import com.booktracker.service.BookSearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookSearchService bookSearchService;

    public BookController(BookSearchService bookSearchService) {
        this.bookSearchService = bookSearchService;
    }

    @GetMapping("/search")
    public ResponseEntity<List<BookDetail>> searchBooks(@RequestParam String query) {
        List<BookDetail> results = bookSearchService.searchBooks(query);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/details/{bookId}")
    public ResponseEntity<BookDetail> getBookDetails(@PathVariable String bookId) {
        BookDetail details = bookSearchService.getBookDetails(bookId);
        if (details == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(details);
    }
}
