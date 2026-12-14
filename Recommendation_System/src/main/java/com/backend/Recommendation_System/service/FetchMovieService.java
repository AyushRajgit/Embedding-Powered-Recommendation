package com.backend.Recommendation_System.service;

import com.backend.Recommendation_System.dto.PlainMovieDTO;
import com.backend.Recommendation_System.dto_mapper.Movie_To_PlainMovieDTO;
import com.backend.Recommendation_System.entity.Movie;
import com.backend.Recommendation_System.repository.FetchMovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FetchMovieService {

    private final FetchMovieRepository fetchMovieRepository;
    private final Movie_To_PlainMovieDTO movieTo_PlainMovieDTO = new  Movie_To_PlainMovieDTO();

    @Autowired
    public FetchMovieService(FetchMovieRepository fetchMovieRepository) {
        this.fetchMovieRepository = fetchMovieRepository;
    }

    public List<PlainMovieDTO> fetchAllMovies() {
        List<Movie> movies = fetchMovieRepository.findAllMovies();

        List<PlainMovieDTO> plainMovieDTO = movieTo_PlainMovieDTO.convertMovieListToPlainMovieDTO(movies);

        return plainMovieDTO;
    }
}
