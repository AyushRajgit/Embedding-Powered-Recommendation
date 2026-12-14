import { movies, movieById } from '../data/movies';
import { api } from './api';

const tmdbImageBase = 'https://image.tmdb.org/t/p/w500';
const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokenize = (value) => normalize(value).split(/\s+/).filter((word) => word.length > 2 && !['the', 'and', 'with', 'for', 'that', 'like', 'find', 'want', 'watch', 'something', 'movie', 'about', 'into', 'from', 'this'].includes(word));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function resolvePosterUrl(imageUrl) {
  const value = String(imageUrl || '').trim();
  if (!value) return '';
  if (/^(https?:|data:)/i.test(value)) return value;
  if (value.startsWith('//')) return `https:${value}`;
  return `${tmdbImageBase}${value.startsWith('/') ? value : `/${value}`}`;
}

export function mapRecommendationMovie(result) {
  const original = movieById(result.movieId);
  const parsed = Number(result.cosineSimilarity);
  const cosineSimilarity = Number.isFinite(parsed) ? parsed : null;
  return {
    ...(original || {}),
    id: result.movieId,
    title: result.movieName || original?.title || 'Untitled movie',
    overview: result.description || original?.overview || 'A movie from your recommendation results.',
    poster: resolvePosterUrl(result.imageUrl) || original?.poster || '',
    imageUrl: result.imageUrl || '',
    backdrop: original?.backdrop || '',
    genres: original?.genres || [],
    year: original?.year || '',
    rating: original?.rating || null,
    cosineSimilarity,
  };
}

export function getDemoMovieCatalog() {
  return movies;
}

function mapCatalogMovie(row) {
  const original = movieById(row.id);
  const poster = resolvePosterUrl(row.poster_path) || original?.poster || '';
  return {
    ...(original || {}),
    id: row.id,
    title: row.original_title || original?.title || 'Untitled movie',
    overview: row.overview || original?.overview || '',
    popularity: row.popularity ?? original?.popularity ?? 0,
    poster,
    imageUrl: row.poster_path || original?.imageUrl || '',
    backdrop: original?.backdrop || poster,
    year: original?.year || '',
    rating: original?.rating ?? null,
    genres: original?.genres || [],
  };
}

async function requestMovieCatalog() {
  try {
    // Read-only catalog contract: GET /api/fetchMovies/all -> List<PlainMovieDTO>.
    const { data } = await api.get('/api/fetchMovies/all');
    if (!Array.isArray(data)) throw new Error('The movie catalog endpoint returned an unexpected response.');
    return { movies: data.map(mapCatalogMovie), source: 'backend', error: null };
  } catch (error) {
    return {
      movies,
      source: 'demo',
      error: error?.response?.status
        ? `Movie catalog endpoint returned HTTP ${error.response.status}.`
        : 'Could not reach the movie catalog endpoint.',
    };
  }
}

let inFlightCatalogRequest;

export function fetchMovieCatalog() {
  if (inFlightCatalogRequest) return inFlightCatalogRequest;
  inFlightCatalogRequest = requestMovieCatalog().finally(() => { inFlightCatalogRequest = undefined; });
  return inFlightCatalogRequest;
}

export function getMovieDetails(id, stateMovie) {
  return stateMovie || movieById(id) || null;
}

export function searchDemoCatalog(query) {
  const queryTokens = [...new Set(tokenize(query))];
  if (!queryTokens.length) return [];
  return movies.map((movie) => {
    const searchable = new Set(tokenize([movie.title, movie.overview, movie.genres.join(' '), movie.tags.join(' ')].join(' ')));
    const matched = queryTokens.filter((token) => searchable.has(token) || [...searchable].some((word) => word.startsWith(token) || token.startsWith(word)));
    const coverage = matched.length / queryTokens.length;
    return { ...movie, _rank: matched.length ? clamp(.57 + coverage * .35 + matched.length * .008, .58, .96) : 0 };
  }).filter((movie) => movie._rank > 0)
    .sort((a, b) => b._rank - a._rank || b.rating - a.rating)
    .slice(0, 10)
    .map(({ _rank, ...movie }) => ({ ...movie, demoRelevance: _rank }));
}

export function getDemoNeighbors(movie) {
  const genres = new Set(movie.genres || []);
  const tags = new Set((movie.tags || []).flatMap(tokenize));
  return movies.filter((candidate) => String(candidate.id) !== String(movie.id))
    .map((candidate) => {
      const genreOverlap = candidate.genres.filter((genre) => genres.has(genre)).length;
      const tagOverlap = candidate.tags.flatMap(tokenize).filter((tag) => tags.has(tag)).length;
      return { ...candidate, _rank: genreOverlap * 3 + tagOverlap };
    }).sort((a, b) => b._rank - a._rank || b.rating - a.rating)
    .slice(0, 8)
    .map(({ _rank, ...candidate }) => candidate);
}
