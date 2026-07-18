import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiInfo, FiStar } from 'react-icons/fi';
import {
  getPopularMovies,
  getMovieDetails,
  getMovieGenreList,
  findTrailer,
  pickRandom,
  truncate,
  formatRuntime,
  IMG,
} from '../../../services/tmdb';
import TrailerModal from '../../ui/TrailerModal/TrailerModal';
import './HeroBanner.css';

const HeroBanner = () => {
  const [movie, setMovie] = useState(null);
  const [genreMap, setGenreMap] = useState({});
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    Promise.all([getPopularMovies(), getMovieGenreList()])
      .then(async ([popular, genres]) => {
        if (cancelled) return;

        const map = {};
        (genres.genres || []).forEach((g) => { map[g.id] = g.name; });
        setGenreMap(map);

        const picked = pickRandom(popular.results || []);
        if (!picked) return;

        // Fetch full details for runtime + a trailer candidate
        const details = await getMovieDetails(picked.id);
        if (cancelled) return;
        setMovie(details);
        const trailer = findTrailer(details.videos?.results || []);
        setTrailerKey(trailer?.key || null);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const handlePlay = useCallback(() => {
    if (trailerKey) {
      setShowTrailer(true);
    } else if (movie) {
      navigate(`/movie/${movie.id}`);
    }
  }, [trailerKey, movie, navigate]);

  const handleInfo = useCallback(() => {
    if (movie) navigate(`/movie/${movie.id}`);
  }, [movie, navigate]);

  if (!movie) {
    return <div className="hero-banner hero-banner--empty" aria-hidden="true" />;
  }

  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const runtime = formatRuntime(movie.runtime);
  const genres = (movie.genre_ids || movie.genres?.map((g) => g.id) || [])
    .map((id) => genreMap[id])
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="hero-banner">
      <div className="hero-banner__backdrop">
        <img
          src={IMG.backdrop(movie.backdrop_path)}
          alt=""
          className="hero-banner__img"
        />
        <div className="hero-banner__mask" />
      </div>

      <div className="hero-banner__content">
        <h1 className="hero-banner__title">{movie.title}</h1>

        <div className="hero-banner__tags">
          {year && <span>{year}</span>}
          {rating && (
            <span className="hero-banner__rating">
              <FiStar /> {rating}
            </span>
          )}
          {runtime && <span>{runtime}</span>}
          {genres.map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>

        <p className="hero-banner__desc">{truncate(movie.overview, 220)}</p>

        <div className="hero-banner__actions">
          <button className="hero-banner__btn hero-banner__btn--play" onClick={handlePlay}>
            <FiPlay /> Play
          </button>
          <button className="hero-banner__btn hero-banner__btn--info" onClick={handleInfo}>
            <FiInfo /> Info
          </button>
        </div>
      </div>

      {showTrailer && trailerKey && (
        <TrailerModal videoKey={trailerKey} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  );
};

export default HeroBanner;
