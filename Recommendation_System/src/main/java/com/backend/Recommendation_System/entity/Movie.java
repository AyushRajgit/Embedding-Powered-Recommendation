package com.backend.Recommendation_System.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private Long movie_id;

    private String movie_name;

    @Column(columnDefinition = "TEXT")
    private String movie_description;

    private LocalDate release_date;

    private Double popularity;

    private Double voteAverage;

    private String poster_path;

    public Movie(Long movie_id, String movie_name, String movie_description, LocalDate release_date, Double popularity, Double voteAverage, String poster_path) {
        this.movie_id = movie_id;
        this.movie_name = movie_name;
        this.movie_description = movie_description;
        this.release_date = release_date;
        this.popularity = popularity;
        this.voteAverage = voteAverage;
        this.poster_path = poster_path;
    }
}
