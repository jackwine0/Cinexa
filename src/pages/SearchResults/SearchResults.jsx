import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { searchMovies } from '../../services/tmdb';
import MovieCard from '../../components/movie/MovieCard/MovieCard';
import EmptyState from '../../components/ui/EmptyState/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton/Skeleton';
import './SearchResults.css';

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('query') || '';
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setResults(null);
    searchMovies(query).then((data) => {
      if (!cancelled) setResults(data.results || []);
    });
    return () => { cancelled = true; };
  }, [query]);

  return (
    <div className="search-results">
      <h1 className="search-results__heading">
        {query ? <>Results for “{query}”</> : 'Search'}
      </h1>

      {results === null && (
        <div className="search-results__grid">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="search-results__skeleton" />
          ))}
        </div>
      )}

      {results !== null && results.length === 0 && (
        <EmptyState
          icon={FiSearch}
          title="No matches found"
          message={query ? `Nothing came up for "${query}". Try another title.` : 'Type something in the search bar to get started.'}
        />
      )}

      {results !== null && results.length > 0 && (
        <div className="search-results__grid">
          {results.map((movie) => (
            <MovieCard key={movie.id} item={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
