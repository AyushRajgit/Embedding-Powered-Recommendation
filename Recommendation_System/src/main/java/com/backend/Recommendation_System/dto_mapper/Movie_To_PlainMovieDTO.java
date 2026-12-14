package com.backend.Recommendation_System.dto_mapper;

import com.backend.Recommendation_System.dto.PlainMovieDTO;
import com.backend.Recommendation_System.entity.Movie;

import java.util.ArrayList;
import java.util.List;

public class Movie_To_PlainMovieDTO {
    public PlainMovieDTO mapMovieToPlainMovieDTO(Movie movie) {
        PlainMovieDTO movieDTO = new PlainMovieDTO(
                movie.getMovie_id(),
                movie.getMovie_name(),
                movie.getMovie_description(),
                movie.getPopularity(),
                movie.getPoster_path()
        );

        return movieDTO;
    }

    public List<PlainMovieDTO> convertMovieListToPlainMovieDTO(List<Movie> movieList) {
        List<PlainMovieDTO> movieDTOList = new ArrayList<>();
        for (Movie movie : movieList) {
            movieDTOList.add(mapMovieToPlainMovieDTO(movie));
        }

        return movieDTOList;
    }
}
