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

}
