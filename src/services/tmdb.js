// ============================================================
// TMDB API service layer.
// Centralizes every request Cinexa makes to The Movie Database
// so components never construct URLs or call fetch/axios directly.
// ============================================================

const API_KEY = import.meta.env.VITE_TMDB_API_KEY ;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMG = {
  poster: (path, size = 'w500') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
  backdrop: (path, size = 'original') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
  profile: (path, size = 'w300') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
};

async function request(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'en-US');
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
  });

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`TMDB request failed (${res.status}): ${path}`);
  }
  return res.json();
}

// ---- Discover / lists ----
export const getPopularMovies   = (page = 1) => request('/movie/popular', { page });
export const getTopRatedMovies  = (page = 1) => request('/movie/top_rated', { page });
export const getUpcomingMovies  = (page = 1) => request('/movie/upcoming', { page });
export const getTrendingMovies  = ()          => request('/trending/movie/week');
export const getPopularTV       = (page = 1) => request('/tv/popular', { page });
export const getTopRatedTV      = (page = 1) => request('/tv/top_rated', { page });
export const getTrendingTV      = ()          => request('/trending/tv/week');

export const GENRES = {
  movies: { action: 28, scifi: 878, horror: 27 },
  tvShows: { action: 10759, scifi: 10765, horror: 9648 },
  originalContent: { seminar: 99, tutorials: 99, documentary: 99 }, // documentary genre stand-in
};

export const discoverMovies = (genreId, page = 1) =>
  request('/discover/movie', { with_genres: genreId, page });

export const discoverTV = (genreId, page = 1) =>
  request('/discover/tv', { with_genres: genreId, page });

export const getMovieGenreList = () => request('/genre/movie/list');

// ---- Detail views ----
export const getMovieDetails = (id) =>
  request(`/movie/${id}`, { append_to_response: 'videos,credits,similar' });

export const getMovieVideos  = (id) => request(`/movie/${id}/videos`);
export const getMovieCredits = (id) => request(`/movie/${id}/credits`);
export const getSimilarMovies = (id) => request(`/movie/${id}/similar`);

// ---- Search ----
export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page });

// ---- Helpers ----
export function findTrailer(videos = []) {
  return (
    videos.find((v) => v.type === 'Trailer' && v.site === 'YouTube') ||
    videos.find((v) => v.site === 'YouTube') ||
    null
  );
}

export function pickRandom(list = []) {
  if (!list.length) return null;
  return list[Math.floor(Math.random() * list.length)];
}

export function truncate(str, num) {
  if (!str) return '';
  return str.length > num ? `${str.slice(0, num).trim()}…` : str;
}

export function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}
