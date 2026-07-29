import axios from 'axios';

/**
 * GoalPulse's football data source is the free, key-less API documented at:
 * https://github.com/topaloglusamet/football-api  (docs: https://samettopaloglu.com/futboldoc.html)
 *
 * No authentication is required — every endpoint is a plain GET against
 * futbol.php with query params. This client enforces GET-only at the
 * interceptor level so the "no auth, read-only" contract can never
 * accidentally drift.
 */

const FOOTBALL_BASE_URL = process.env.REACT_APP_API_FOOTBALL_BASE_URL || '/api/football';
const NEWS_BASE_URL = process.env.REACT_APP_NEWS_API_BASE_URL || '';

export const footballClient = axios.create({
  baseURL: FOOTBALL_BASE_URL,
  timeout: 15000,
});

// Optional, separate news source (the football-api repo above has no news
// endpoints). Only wired up if VITE_NEWS_API_KEY is set — see newsApi.js.
export const newsClient = axios.create({
  baseURL: NEWS_BASE_URL,
  timeout: 15000,
});

// --- Simple in-memory GET cache (per session) ---------------------------
const cache = new Map();
const DEFAULT_TTL_MS = 60_000;

function cacheKey(config) {
  return `${config.url}?${new URLSearchParams(config.params || {}).toString()}`;
}

function attachGetCache(client, ttlMs = DEFAULT_TTL_MS) {
  client.interceptors.request.use((config) => {
    if ((config.method || 'get').toLowerCase() !== 'get') {
      // Guard rail: this app is GET-only by design.
      throw new Error('Only GET requests are permitted in GoalPulse API clients.');
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => {
      if (response.config.method === 'get' && !response.config.skipCache) {
        cache.set(cacheKey(response.config), {
          data: response.data,
          expires: Date.now() + ttlMs,
        });
      }
      return response;
    },
    (error) => {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Unexpected network error. Please try again.';
      return Promise.reject({ message, status: error.response?.status ?? 0 });
    }
  );
}

export function getCached(client, config) {
  const key = cacheKey(config);
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) {
    return Promise.resolve({ data: hit.data, fromCache: true });
  }
  return client.get(config.url, config).then((res) => ({ data: res.data, fromCache: false }));
}

attachGetCache(footballClient);
attachGetCache(newsClient);
