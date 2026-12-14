package com.backend.Recommendation_System.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PlainMovieDTO {
    private Long id;
    private String original_title;
    private String overview;
    private Double popularity;
    private String poster_path;
}
