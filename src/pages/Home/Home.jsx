import { useCallback } from 'react';
import HeroBanner from '../../components/movie/HeroBanner/HeroBanner';
import MovieRow from '../../components/movie/MovieRow/MovieRow';
import {
  getUpcomingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getPopularTV,
} from '../../services/tmdb';
import './Home.css';

const Home = () => {
  // Stable references so MovieRow doesn't re-fetch on every render
  const fetchUpcoming = useCallback(() => getUpcomingMovies(), []);
  const fetchPopular  = useCallback(() => getPopularMovies(), []);
  const fetchTopRated = useCallback(() => getTopRatedMovies(), []);
  const fetchTrending  = useCallback(() => getTrendingMovies(), []);
  const fetchTV        = useCallback(() => getPopularTV(), []);

  return (
    <div className="home">
      <HeroBanner />
      <div className="home__rows">
        <MovieRow title="Trending Now"     fetchData={fetchTrending} />
        <MovieRow title="Upcoming Movies"  fetchData={fetchUpcoming} />
        <MovieRow title="Popular Movies"   fetchData={fetchPopular} />
        <MovieRow title="Top Rated Movies" fetchData={fetchTopRated} />
        <MovieRow title="Popular TV"       fetchData={fetchTV} mediaType="tv" />
      </div>
    </div>
  );
};

export default Home;
