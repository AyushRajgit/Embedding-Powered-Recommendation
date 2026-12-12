package com.backend.Recommendation_System.service;

import com.backend.Recommendation_System.dto.TMDBMovieResponseDTO;
import com.backend.Recommendation_System.repository.TMDBMovieRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class TMDBMovieService {

    @Value("${tmdb.base-url}")
    private String baseUrl;

    @Value("${tmdb.access-token}")
    private String accessToken;

    private final RestClient restClient;
    private final TMDBMovieRepository tmdbMovieRepository;

    public TMDBMovieService(TMDBMovieRepository tmdbMovieRepository) {
        this.restClient = RestClient.builder()
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken)
                .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
                .build();
        this.tmdbMovieRepository = tmdbMovieRepository;
    }

    public List<TMDBMovieResponseDTO.MovieInfo> fetchMovieFromTMDB() {
        TMDBMovieResponseDTO movieResponseDTO = restClient
                .get()
                .uri("https://api.themoviedb.org/3/movie/popular?page={page}", 1)
                .retrieve()
                .body(TMDBMovieResponseDTO.class);


        return movieResponseDTO.getResults();
    }
}
