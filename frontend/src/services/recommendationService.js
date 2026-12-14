import { api } from './api';
import { getDemoNeighbors, mapRecommendationMovie } from './movieService';

const inFlightRecommendations = new Map();

async function requestSimilarMovies(movie) {
  try {
    // CurrentMovieSimilarityController maps this request as POST with a JSON body.
    const { data } = await api.post('/api/currentMovie/similarity', {
      movieId: movie.id,
      movieName: movie.title,
      description: movie.overview,
      cosineSimilarity: 0,
      imageUrl: movie.imageUrl || movie.poster || '',
    });
    if (!Array.isArray(data)) throw new Error('The similarity endpoint returned an unexpected response.');
    return { movies: data.map(mapRecommendationMovie), source: 'backend' };
  } catch {
    return { movies: getDemoNeighbors(movie), source: 'demo' };
  }
}

export function getSimilarMovies(movie) {
  const key = String(movie.id);
  const existing = inFlightRecommendations.get(key);
  if (existing) return existing;

  const request = requestSimilarMovies(movie).finally(() => inFlightRecommendations.delete(key));
  inFlightRecommendations.set(key, request);
  return request;
}
