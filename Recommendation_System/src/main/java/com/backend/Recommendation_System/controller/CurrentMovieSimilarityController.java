package com.backend.Recommendation_System.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/currentMovie")
public class CurrentMovieSimilarityController {
//
//    @GetMapping("/similarity")
//    public ResponseEntity<List<>> getSimilarMovies(@RequestParam String movieId){
//        List<> similarMovie = ;
//        return ResponseEntity.status(HttpStatus.OK).body(similarMovie);
//    }
}
