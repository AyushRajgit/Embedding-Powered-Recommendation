package com.backend.Recommendation_System.embedding_modal;

import com.backend.Recommendation_System.dto.EmbeddingMovieData;
import com.backend.Recommendation_System.entity.Movie;
import com.backend.Recommendation_System.repository.FetchMovieRepository;
import com.backend.Recommendation_System.repository.TMDBMovieRepository;
import jakarta.annotation.PostConstruct;
import lombok.Getter;
import lombok.Setter;
import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@Getter
@Setter
public class Embedding_Modal {

    private final EmbeddingModel embeddingModal;
    private List<EmbeddingMovieData> movieVectors;
    private final FetchMovieRepository movieRepo;

    @Autowired
    public Embedding_Modal(EmbeddingModel embeddingModal, FetchMovieRepository movieRepo) {
        this.embeddingModal = embeddingModal;
        this.movieVectors = new ArrayList<>();
        this.movieRepo = movieRepo;
    }

    public float[] getEmbeddingVector(String title, String description, Double popularity) {
        float[] embeddingVector = embeddingModal
                .embed(new Document("Title : " + title +
                                   " Description : " + description +
                                   " Popularity : " + popularity)
                );

        return embeddingVector;
    }

    public float[] getEmbeddingVector(String naturalLanguage) {
        float[] embeddingVector = embeddingModal
                .embed(naturalLanguage);

        return embeddingVector;
    }

    public void constructMoviesEmbeddingVectors() {
        List<Movie> movies = movieRepo.findAllMovies();

        for (Movie movie : movies) {
            float[] vector = getEmbeddingVector(movie.getMovie_name(), movie.getMovie_description(), movie.getPopularity());
            movieVectors.add(new EmbeddingMovieData(
                    movie.getMovie_id(),
                    movie.getMovie_name(),
                    movie.getMovie_description(),
                    movie.getPoster_path(),
                    vector
            ));
        }

        System.out.println("Movie embedding completed!!");
    }

}
