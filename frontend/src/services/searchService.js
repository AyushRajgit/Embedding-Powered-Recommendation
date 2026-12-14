import { api } from './api';
import { mapRecommendationMovie, searchDemoCatalog } from './movieService';

const inFlightSearches = new Map();

async function requestSearchByMeaning(query) {
  try {
    // NaturalLanguageSearchController maps this request as POST with a JSON body.
    const { data } = await api.post('/api/naturalLanguage/similarMovie', {
      naturalLanguage: query,
    });
    if (!Array.isArray(data)) throw new Error('The vector endpoint returned an unexpected response.');
    return { movies: data.map(mapRecommendationMovie), source: 'backend', error: null };
  } catch (error) {
    const timedOut = error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT';
    return {
      movies: searchDemoCatalog(query),
      source: 'demo',
      error: error?.response?.status
        ? `Vector endpoint returned HTTP ${error.response.status}.`
        : timedOut
          ? 'Vector search exceeded six minutes while preparing movie embeddings. Confirm the backend and embedding service are responding.'
        : 'Could not reach the vector recommendation endpoint.',
    };
  }
}

export function searchByMeaning(query) {
  const key = query.trim();
  const existing = inFlightSearches.get(key);
  if (existing) return existing;

  const request = requestSearchByMeaning(query).finally(() => inFlightSearches.delete(key));
  inFlightSearches.set(key, request);
  return request;
}
