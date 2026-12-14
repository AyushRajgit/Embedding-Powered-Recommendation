package com.backend.Recommendation_System.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmbeddingMovieData {
    private Long movieId;
    private String movieName;
    private String description;
    private String imageUrl;
    private float[] vector;
}
