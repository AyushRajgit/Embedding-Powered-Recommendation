package com.backend.Recommendation_System.service;

import com.backend.Recommendation_System.dto.CosineMovieData;
import com.backend.Recommendation_System.dto.EmbeddingMovieData;
import com.backend.Recommendation_System.dto.NaturalLanguageRequest;
import com.backend.Recommendation_System.embedding_modal.Embedding_Modal;
import org.checkerframework.checker.units.qual.K;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NaturalLanguageSearchService {

    @Value("${top.K.Movie.Recommendation}")
    private int K_RECOMMENDATION;
    private final Embedding_Modal embedding_modal;
    private List<EmbeddingMovieData> movieVector;

    @Autowired
    public NaturalLanguageSearchService(Embedding_Modal embedding_modal) {
        this.embedding_modal = embedding_modal;
    }

    public void initializeMovieVectors() {
        embedding_modal.constructMoviesEmbeddingVectors();
        movieVector = embedding_modal.getMovieVectors();
    }

    public List<CosineMovieData> getSimilarMovies(NaturalLanguageRequest naturalLanguageRequest) {
        movieVector = new ArrayList<>();
        initializeMovieVectors();
        float[] userVector = embedding_modal.getEmbeddingVector(naturalLanguageRequest.getNaturalLanguage());

        List<CosineMovieData> movieDataList = new ArrayList<>();
        for (EmbeddingMovieData movieData : movieVector) {
            Double cosineSimilarity = getCosinSimilarity(movieData.getVector(), userVector);
            movieDataList.add(new CosineMovieData(
                    movieData.getMovieId(),
                    movieData.getMovieName(),
                    movieData.getDescription(),
                    cosineSimilarity,
                    movieData.getImageUrl()
            ));
        }


        movieDataList.sort((vector1, vector2) -> Double.compare(vector2.getCosineSimilarity(), vector1.getCosineSimilarity()));

        return getTopKMovies(movieDataList);
    }

    public Double getCosinSimilarity(float[] vector1, float[] vector2) {
        /*
             cosine similarity = A . B
                                --------
                                |A| |B|
         */

        Double magnitude1 = 0.0, magnitude2 = 0.0;
        Double dotProduct = 0.0;

        for (int i = 0; i < vector1.length; i++) {
            dotProduct += vector1[i] * vector2[i];
            magnitude1 += vector1[i] * vector1[i];
            magnitude2 += vector2[i] * vector2[i];
        }

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        if (magnitude1 == 0 || magnitude2 == 0) {
            return 0.0;
        }

        return (dotProduct / (magnitude1 * magnitude2));
    }

    public List<CosineMovieData> getTopKMovies(List<CosineMovieData> movieDataList) {
        List<CosineMovieData> topKMovies = new ArrayList<>();
        for (int i = 0; i < K_RECOMMENDATION; i++) {
            topKMovies.add(movieDataList.get(i));
        }

        return topKMovies;
    }
}
