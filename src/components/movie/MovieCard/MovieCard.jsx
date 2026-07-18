import { useNavigate } from 'react-router-dom';
import { FiHeart, FiX, FiStar } from 'react-icons/fi';
import { IMG } from '../../../services/tmdb';
import { useWatchlist } from '../../../contexts/WatchlistContext';
import { useLazyImage } from '../../../hooks/useLazyImage';
import './MovieCard.css';

const MovieCard = ({ item, variant = 'row', onRemove }) => {
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist, removeFromWatchlist } = useWatchlist();
  const { elementRef, isVisible, isLoaded, setIsLoaded } = useLazyImage();

  const title = item.title || item.name;
  const rating = item.vote_average ? item.vote_average.toFixed(1) : null;
  const inWatchlist = isInWatchlist(item.id);
  const isWatchlistVariant = variant === 'watchlist';

  const handleClick = () => navigate(`/movie/${item.id}`);

  const handleWatchlistClick = (e) => {
    e.stopPropagation();
    if (isWatchlistVariant) {
      // Let the parent (e.g. the Watchlist grid) animate the item out
      // before it's actually removed from state.
      onRemove ? onRemove(item.id) : removeFromWatchlist(item.id);
    } else {
      toggleWatchlist(item);
    }
  };

  return (
    <div
      className="movie-card"
      ref={elementRef}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={`movie-card__poster${isLoaded ? ' is-loaded' : ''}`}>
        {isVisible && item.poster_path && (
          <img
            src={IMG.poster(item.poster_path)}
            alt={title}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
          />
        )}
        {(!isVisible || !item.poster_path) && <div className="movie-card__placeholder" />}

        <div className="movie-card__overlay">
          <p className="movie-card__title">{title}</p>
          <div className="movie-card__meta">
            {rating && (
              <span className="movie-card__rating">
                <FiStar /> {rating}
              </span>
            )}
            {item.release_date && (
              <span className="movie-card__year">{item.release_date.slice(0, 4)}</span>
            )}
          </div>
        </div>

        <button
          className={`movie-card__action${inWatchlist ? ' is-active' : ''}`}
          onClick={handleWatchlistClick}
          aria-label={
            isWatchlistVariant
              ? 'Remove from watchlist'
              : inWatchlist
              ? 'Remove from watchlist'
              : 'Add to watchlist'
          }
        >
          {isWatchlistVariant ? <FiX /> : <FiHeart />}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
