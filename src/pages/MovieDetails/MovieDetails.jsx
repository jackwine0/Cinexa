import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiPlay, FiHeart, FiStar } from 'react-icons/fi';
import {
  getMovieDetails,
  findTrailer,
  formatRuntime,
  IMG,
} from '../../services/tmdb';
import { useWatchlist } from '../../contexts/WatchlistContext';
import MovieCard from '../../components/movie/MovieCard/MovieCard';
import TrailerModal from '../../components/ui/TrailerModal/TrailerModal';
import { Skeleton } from '../../components/ui/Skeleton/Skeleton';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  useEffect(() => {
    let cancelled = false;
    setMovie(null);
    getMovieDetails(id).then((data) => {
      if (!cancelled) setMovie(data);
    });
    window.scrollTo({ top: 0 });
    return () => { cancelled = true; };
  }, [id]);

  if (!movie) {
    return (
      <div className="movie-details movie-details--loading">
        <Skeleton className="movie-details__skeleton-hero" />
      </div>
    );
  }

  const trailer = findTrailer(movie.videos?.results || []);
  const cast = movie.credits?.cast?.slice(0, 8) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="movie-details">
      <div className="movie-details__hero">
        <img
          src={IMG.backdrop(movie.backdrop_path)}
          alt=""
          className="movie-details__backdrop"
        />
        <div className="movie-details__mask" />

        <div className="movie-details__hero-content">
          <h1 className="movie-details__title">{movie.title}</h1>
          <div className="movie-details__tags">
            {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
            {movie.vote_average > 0 && (
              <span className="movie-details__rating"><FiStar /> {movie.vote_average.toFixed(1)}</span>
            )}
            {movie.runtime > 0 && <span>{formatRuntime(movie.runtime)}</span>}
            {movie.genres?.slice(0, 3).map((g) => <span key={g.id}>{g.name}</span>)}
          </div>
          <p className="movie-details__overview">{movie.overview}</p>

          <div className="movie-details__actions">
            {trailer && (
              <button className="movie-details__btn movie-details__btn--play" onClick={() => setShowTrailer(true)}>
                <FiPlay /> Play trailer
              </button>
            )}
            <button
              className={`movie-details__btn movie-details__btn--watchlist${inWatchlist ? ' is-active' : ''}`}
              onClick={() => toggleWatchlist(movie)}
            >
              <FiHeart /> {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="movie-details__section">
          <h3 className="movie-details__section-title">Cast</h3>
          <div className="movie-details__cast">
            {cast.map((member) => (
              <div className="cast-member" key={member.id}>
                <div className="cast-member__photo">
                  {member.profile_path && (
                    <img src={IMG.profile(member.profile_path)} alt={member.name} />
                  )}
                </div>
                <p className="cast-member__name">{member.name}</p>
                <p className="cast-member__role">{member.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section className="movie-details__section">
          <h3 className="movie-details__section-title">Similar Titles</h3>
          <div className="movie-details__similar">
            {similar.map((m) => (
              <MovieCard key={m.id} item={m} />
            ))}
          </div>
        </section>
      )}

      {showTrailer && trailer && (
        <TrailerModal videoKey={trailer.key} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  );
};

export default MovieDetails;
