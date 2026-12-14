package com.backend.Recommendation_System.repository;

import com.backend.Recommendation_System.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TMDBMovieRepository extends JpaRepository<Movie, Long> {

    @Query("SELECT m FROM Movie m WHERE m.movie_id = :movieId")
    Optional<Movie> findMovieByMovieId(@Param("movieId") Long movieId);
}