import axios from 'axios';

// Set VITE_API_BASE_URL in production. In development Vite proxies /api to Spring Boot.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  // The semantic backend currently builds movie embeddings before responding.
  timeout: 360000,
  headers: { 'Content-Type': 'application/json' },
});
