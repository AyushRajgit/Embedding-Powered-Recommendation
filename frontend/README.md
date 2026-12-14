# NEBULA — Semantic Movie Intelligence

A cinematic React/Vite movie discovery app with an interactive vector universe, natural-language search, recommendation relationship graph, watchlist, search history, and mood shortcuts.

## Start the app

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173`. The development proxy forwards `/api` to `http://localhost:8080`. Set `VITE_BACKEND_PROXY_TARGET` in `.env.local` if Spring Boot runs at another address. For production, `VITE_API_BASE_URL` can point Axios to the configured API origin or same-origin reverse proxy.

## Backend contracts used

- `GET /api/fetchMovies/all` loads the initial movie catalog as `{ id, original_title, overview, popularity, poster_path }` records. The home page shows the most popular database titles and Explore browses the full catalog. `poster_path` can be a full URL or a TMDB-relative path.
- `POST /api/naturalLanguage/similarMovie` sends `{ "naturalLanguage": "..." }` and expects `{ movieId, movieName, description, cosineSimilarity, imageUrl }` records.
- `POST /api/currentMovie/similarity` sends `{ movieId, movieName, description, cosineSimilarity, imageUrl }` and expects the same records.

Search results show the backend `cosineSimilarity` as a semantic similarity value, never as a probability. `imageUrl` accepts a full URL or a TMDB-relative poster path. If the endpoint is unavailable, results are clearly labeled as local demo relevance.

The backend does not expose raw embedding vectors or PCA/UMAP coordinates. The Vector Universe therefore uses a clearly labeled illustrative 3D projection with demo coordinates; it never presents those coordinates as the model’s embeddings. The relationship graph uses actual query-to-movie cosine scores when a live search result is available.

If the catalog endpoint is unavailable, the frontend clearly labels its isolated sample catalog. Watchlist and search history are saved in local storage.

## Project areas

- `src/components/layout`: responsive sidebar and top search bar
- `src/components/vector`: Three.js hero sphere and interactive demo projection
- `src/components/search`: semantic query UI
- `src/components/movies`: movie cards and carousels
- `src/components/graph`: query-to-neighbor relationship explorer
- `src/pages`: Home, Semantic Search, Vector Universe, Explore, Mood Discovery, Movie Details, Watchlist, History, Settings
- `src/services`: Axios client plus movie, search, and recommendation services
