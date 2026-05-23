package com.booktracker.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.booktracker.model.BookDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Service
public class BookSearchService {
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<BookDetail> searchBooks(String query) {
        List<BookDetail> results = new ArrayList<>();
        if (query == null || query.trim().isEmpty()) {
            return results;
        }

        try {
            String encodedQuery = URLEncoder.encode(query, StandardCharsets.UTF_8);
            String url = "https://www.googleapis.com/books/v1/volumes?q=" + encodedQuery + "&maxResults=24";

            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                JsonNode items = root.path("items");

                if (items.isArray()) {
                    for (JsonNode item : items) {
                        results.add(parseBookItem(item));
                    }
                }
            }
        } catch (Exception e) {
            // Log error and return empty or partial results
            System.err.println("Error calling Google Books API: " + e.getMessage());
        }

        return results;
    }

    public BookDetail getBookDetails(String bookId) {
        if (bookId == null || bookId.trim().isEmpty()) {
            return null;
        }

        try {
            String url = "https://www.googleapis.com/books/v1/volumes/" + bookId;
            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                return parseBookItem(root);
            }
        } catch (Exception e) {
            System.err.println("Error fetching book details from Google Books: " + e.getMessage());
        }

        return null;
    }

    private BookDetail parseBookItem(JsonNode item) {
        String id = item.path("id").asText();
        JsonNode volumeInfo = item.path("volumeInfo");

        String title = volumeInfo.path("title").asText("Unknown Title");
        
        List<String> authors = new ArrayList<>();
        JsonNode authorsNode = volumeInfo.path("authors");
        if (authorsNode.isArray()) {
            for (JsonNode author : authorsNode) {
                authors.add(author.asText());
            }
        } else {
            authors.add("Unknown Author");
        }

        String description = volumeInfo.path("description").asText("No description available.");
        
        // Grab cover url
        JsonNode imageLinks = volumeInfo.path("imageLinks");
        String coverUrl = "";
        if (imageLinks.has("thumbnail")) {
            coverUrl = imageLinks.path("thumbnail").asText();
        } else if (imageLinks.has("smallThumbnail")) {
            coverUrl = imageLinks.path("smallThumbnail").asText();
        }
        // Force secure URL if applicable
        if (coverUrl.startsWith("http://")) {
            coverUrl = coverUrl.replace("http://", "https://");
        }

        String publisher = volumeInfo.path("publisher").asText("Unknown Publisher");
        String publishedDate = volumeInfo.path("publishedDate").asText("Unknown Date");
        int pageCount = volumeInfo.path("pageCount").asInt(0);

        List<String> categories = new ArrayList<>();
        JsonNode categoriesNode = volumeInfo.path("categories");
        if (categoriesNode.isArray()) {
            for (JsonNode cat : categoriesNode) {
                categories.add(cat.asText());
            }
        }

        double averageRating = volumeInfo.path("averageRating").asDouble(0.0);

        return BookDetail.builder()
                .id(id)
                .title(title)
                .authors(authors)
                .description(description)
                .coverUrl(coverUrl)
                .publisher(publisher)
                .publishedDate(publishedDate)
                .pageCount(pageCount)
                .categories(categories)
                .averageRating(averageRating)
                .build();
    }
}
