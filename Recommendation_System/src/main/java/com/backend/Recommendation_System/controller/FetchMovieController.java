package com.backend.Recommendation_System.controller;

import com.backend.Recommendation_System.dto.PlainMovieDTO;
import com.backend.Recommendation_System.service.FetchMovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5174/")
@RestController
@RequestMapping("/api/fetchMovies")
public class FetchMovieController {

    private final FetchMovieService fetchMovieService;

    @Autowired
    public FetchMovieController(FetchMovieService fetchMovieService) {
        this.fetchMovieService = fetchMovieService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<PlainMovieDTO>> fetchAllMovies() {
        List<PlainMovieDTO> movies = fetchMovieService.fetchAllMovies();
        return ResponseEntity.status(HttpStatus.OK).body(movies);
    }
}
