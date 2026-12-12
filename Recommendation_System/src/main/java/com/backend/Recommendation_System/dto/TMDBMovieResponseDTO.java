package com.backend.Recommendation_System.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TMDBMovieResponseDTO {
    private int page;
    private List<MovieInfo> results;
    private int total_pages;
    private int total_results;

    @Getter
    @Setter
    @AllArgsConstructor
    @NoArgsConstructor
    public class MovieInfo {
        private Boolean adult;
        private String backdrop_path;
        private List<Integer> genre_ids;
        private Long id;
        private String original_language;
        private String original_title;
        private String overview;
        private Double popularity;
        private String poster_path;
        private String release_date;
        private String title;
        private Boolean video;
        private Double vote_average;
        private Double vote_count;
    }
}
