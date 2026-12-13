package com.backend.Recommendation_System.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CosineMovieData {
    private Long movieId;
    private String movieName;
    private String description;
    private Double cosineSimilarity;
}
