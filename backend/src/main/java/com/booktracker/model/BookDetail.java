package com.booktracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookDetail {
    private String id;
    private String title;
    private List<String> authors;
    private String description;
    private String coverUrl;
    private String publisher;
    private String publishedDate;
    private int pageCount;
    private List<String> categories;
    private double averageRating;
}
