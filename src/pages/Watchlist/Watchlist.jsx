import { useState, useCallback } from 'react';
import { FiBookmark } from 'react-icons/fi';
import { useWatchlist } from '../../contexts/WatchlistContext';
import MovieCard from '../../components/movie/MovieCard/MovieCard';
import EmptyState from '../../components/ui/EmptyState/EmptyState';
import './Watchlist.css';

const Watchlist = ({ showEmpty = true, showHeading = true }) => {
  const { items, removeFromWatchlist } = useWatchlist();
  const [leaving, setLeaving] = useState(() => new Set());

  // Give the removal a moment to animate before it actually leaves the grid
  const handleRemove = useCallback((id) => {
    setLeaving((prev) => new Set(prev).add(id));
    setTimeout(() => {
      removeFromWatchlist(id);
      setLeaving((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 280);
  }, [removeFromWatchlist]);

  if (items.length === 0) {
    if (!showEmpty) return null;
    return (
      <EmptyState
        icon={FiBookmark}
        title="Your watchlist is empty"
        message="Save titles you want to watch later — they'll show up here."
        ctaLabel="Browse movies"
        ctaTo="/browse"
      />
    );
  }

  return (
    <div className="watchlist">
      {showHeading && <h1 className="watchlist__heading">My Watchlist</h1>}
      <div className="watchlist__grid">
        {items.map((movie) => (
          <div
            key={movie.id}
            className={`watchlist__cell${leaving.has(movie.id) ? ' is-leaving' : ''}`}
          >
            <MovieCard item={movie} variant="watchlist" onRemove={handleRemove} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
