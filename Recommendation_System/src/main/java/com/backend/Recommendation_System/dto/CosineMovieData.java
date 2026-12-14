package com.backend.Recommendation_System.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CosineMovieData {
    @NotBlank
    private Long movieId;
    private String movieName;
    private String description;
    private Double cosineSimilarity;
    private String imageUrl;
}
