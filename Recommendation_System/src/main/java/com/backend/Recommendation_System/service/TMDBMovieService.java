package com.backend.Recommendation_System.service;

import com.backend.Recommendation_System.dto.MovieInfo;
import com.backend.Recommendation_System.dto.TMDBMovieResponseDTO;
import com.backend.Recommendation_System.entity.Movie;
import com.backend.Recommendation_System.repository.TMDBMovieRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class TMDBMovieService {

    private final RestClient restClient;
    private final TMDBMovieRepository tmdbMovieRepository;

    public TMDBMovieService(
            @Value("${tmdb.base-url}") String baseUrl,
            @Value("${tmdb.access-token}") String accessToken,
            TMDBMovieRepository tmdbMovieRepository) {

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken)
                .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
                .build();
        this.tmdbMovieRepository = tmdbMovieRepository;
    }

    public List<MovieInfo> fetchMovieFromTMDB(int page) {
        List<MovieInfo> movieInfo = fetchPopularMovies(page);

        saveMovieToDB(movieInfo);
        return movieInfo;
    }

    public List<MovieInfo> fetchPopularMovies(int page) {
        TMDBMovieResponseDTO response = restClient.get()
                .uri("/movie/popular?page={page}", page)
                .retrieve()
                .body(TMDBMovieResponseDTO.class);

        return (response != null && response.getResults() != null)
                ? response.getResults()
                : Collections.emptyList();
    }

    public void saveMovieToDB(List<MovieInfo> movieInfo) {
        List<Movie> movieList = new ArrayList<>();
        int batchSize = 20;

        for (MovieInfo movies : movieInfo) {
            Movie movie = new Movie(
                    movies.getId(),
                    movies.getTitle(),
                    movies.getOverview(),
                    LocalDate.parse(movies.getRelease_date()),
                    movies.getPopularity(),
                    movies.getVote_average(),
                    movies.getPoster_path()
            );

            movieList.add(movie);
            batchSize--;

            if (batchSize == 0) {
                tmdbMovieRepository.saveAll(movieList);
                movieList.clear();
                batchSize = 20;
            }
        }
    }
}