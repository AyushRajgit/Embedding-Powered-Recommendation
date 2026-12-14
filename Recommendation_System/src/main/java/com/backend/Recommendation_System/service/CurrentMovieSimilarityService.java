package com.backend.Recommendation_System.service;

import com.backend.Recommendation_System.dto.CosineMovieData;
import com.backend.Recommendation_System.dto.EmbeddingMovieData;
import com.backend.Recommendation_System.dto.NaturalLanguageRequest;
import com.backend.Recommendation_System.embedding_modal.Embedding_Modal;
import com.backend.Recommendation_System.entity.Movie;
import com.backend.Recommendation_System.repository.TMDBMovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CurrentMovieSimilarityService {

    private final Embedding_Modal embedding_modal;
    private List<EmbeddingMovieData> movieVector;

    private final NaturalLanguageSearchService naturalLanguageSearchService;
    private final TMDBMovieRepository tmdbMovieRepository;

    @Autowired
    public CurrentMovieSimilarityService(NaturalLanguageSearchService naturalLanguageSearchService, Embedding_Modal embedding_modal, TMDBMovieRepository tmdbMovieRepository) {
        this.naturalLanguageSearchService = naturalLanguageSearchService;
        this.embedding_modal = embedding_modal;
        this.tmdbMovieRepository = tmdbMovieRepository;
    }

    public void initializeMovieVectors() {
        embedding_modal.constructMoviesEmbeddingVectors();
        movieVector = embedding_modal.getMovieVectors();
    }

    public List<CosineMovieData> getSimilarMovies(CosineMovieData currentMovieData) {
        movieVector = new ArrayList<>();
        initializeMovieVectors();

        Movie currentMovie = tmdbMovieRepository.findMovieByMovieId(currentMovieData.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found"));
        float[] currentMovieVector = embedding_modal.getEmbeddingVector(currentMovie.getMovie_name(), currentMovie.getMovie_description(), currentMovie.getPopularity());

        List<CosineMovieData> movieDataList = new ArrayList<>();
        for (EmbeddingMovieData movieData : movieVector) {
            Double cosineSimilarity = naturalLanguageSearchService.getCosinSimilarity(movieData.getVector(), currentMovieVector);
            movieDataList.add(new CosineMovieData(
                    movieData.getMovieId(),
                    movieData.getMovieName(),
                    movieData.getDescription(),
                    cosineSimilarity,
                    movieData.getImageUrl()
            ));
        }

        movieDataList.sort((vector1, vector2) -> Double.compare(vector2.getCosineSimilarity(), vector1.getCosineSimilarity()));

        return naturalLanguageSearchService.getTopKMovies(movieDataList);
    }

}
