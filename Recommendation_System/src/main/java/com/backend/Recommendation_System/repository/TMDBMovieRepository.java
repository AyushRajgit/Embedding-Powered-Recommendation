package com.backend.Recommendation_System.repository;

import com.backend.Recommendation_System.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TMDBMovieRepository extends JpaRepository<Movie, Long> {

}