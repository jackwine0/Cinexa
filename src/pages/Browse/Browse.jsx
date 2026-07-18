import { useEffect, useState } from 'react';
import { discoverMovies, discoverTV, GENRES } from '../../services/tmdb';
import MovieCard from '../../components/movie/MovieCard/MovieCard';
import { Skeleton } from '../../components/ui/Skeleton/Skeleton';
import './Browse.css';

const CATEGORIES = [
  { key: 'movies', label: 'Movies', fetcher: discoverMovies, genres: GENRES.movies, mediaType: 'movie' },
  { key: 'tvShows', label: 'TV Shows', fetcher: discoverTV, genres: GENRES.tvShows, mediaType: 'tv' },
  { key: 'originalContent', label: 'Documentaries', fetcher: discoverMovies, genres: GENRES.originalContent, mediaType: 'movie' },
];

const Browse = () => {
  const [categoryKey, setCategoryKey] = useState('movies');
  const category = CATEGORIES.find((c) => c.key === categoryKey);
  const genreKeys = Object.keys(category.genres);
  const [genreKey, setGenreKey] = useState(genreKeys[0]);
  const [items, setItems] = useState(null);

  useEffect(() => {
    const keys = Object.keys(category.genres);
    if (!keys.includes(genreKey)) setGenreKey(keys[0]);
  }, [categoryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false;
    setItems(null);
    category.fetcher(category.genres[genreKey]).then((data) => {
      if (!cancelled) setItems(data.results || []);
    });
    return () => { cancelled = true; };
  }, [categoryKey, genreKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="browse">
      <h1 className="browse__heading">Browse</h1>

      <div className="browse__categories">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            className={`browse__category-btn${categoryKey === c.key ? ' is-active' : ''}`}
            onClick={() => setCategoryKey(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="browse__tabs">
        {genreKeys.map((g) => (
          <button
            key={g}
            className={`browse__tab${genreKey === g ? ' is-active' : ''}`}
            onClick={() => setGenreKey(g)}
          >
            {g.charAt(0).toUpperCase() + g.slice(1)}
          </button>
        ))}
      </div>

      <div className="browse__grid">
        {items === null
          ? Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="browse__skeleton" />
            ))
          : items.map((item) => (
              <MovieCard key={item.id} item={item} mediaType={category.mediaType} />
            ))}
      </div>
    </div>
  );
};

export default Browse;
