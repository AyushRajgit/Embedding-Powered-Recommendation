package com.backend.Recommendation_System.controller;

import com.backend.Recommendation_System.dto.CosineMovieData;
import com.backend.Recommendation_System.service.NaturalLanguageSearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/naturalLanguage")
public class NaturalLanguageSearchController {

    private final NaturalLanguageSearchService naturalLanguageSearchService;

    @Autowired
    public NaturalLanguageSearchController(NaturalLanguageSearchService naturalLanguageSearchService) {
        this.naturalLanguageSearchService = naturalLanguageSearchService;
    }

    @GetMapping("/similarMovie")
    public ResponseEntity<List<CosineMovieData>> getSimilarMovie(@RequestParam String naturalLanguage) {
        List<CosineMovieData> similarMovies = naturalLanguageSearchService.getSimilarMovies(naturalLanguage);
        return ResponseEntity.status(HttpStatus.OK).body(similarMovies);
    }
}
