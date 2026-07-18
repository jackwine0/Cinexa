import { useEffect, useState, useRef, useCallback } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from '../MovieCard/MovieCard';
import { RowSkeleton } from '../../ui/Skeleton/Skeleton';
import './MovieRow.css';

const MovieRow = ({ title, fetchData, mediaType = 'movie' }) => {
  const [movies, setMovies] = useState(null); // null = loading
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const rowRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setMovies(null);
    fetchData()
      .then((data) => {
        if (!cancelled) setMovies(data?.results || []);
      })
      .catch(() => {
        if (!cancelled) setMovies([]);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchData]);

  const updateArrows = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
  }, [movies, updateArrows]);

  const scrollBy = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  if (movies && movies.length === 0) return null;

  return (
    <section className="movie-row">
      <h2 className="movie-row__title">{title}</h2>

      {movies === null ? (
        <RowSkeleton />
      ) : (
        <div className="movie-row__viewport">
          <button
            className={`movie-row__nav movie-row__nav--left${canScrollLeft ? '' : ' is-hidden'}`}
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
          >
            <FiChevronLeft />
          </button>

          <div
            className="movie-row__track no-scrollbar"
            ref={rowRef}
            onScroll={updateArrows}
          >
            {movies.map((item) => (
              <MovieCard key={item.id} item={item} mediaType={mediaType} />
            ))}
          </div>

          <button
            className={`movie-row__nav movie-row__nav--right${canScrollRight ? '' : ' is-hidden'}`}
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </section>
  );
};

export default MovieRow;
