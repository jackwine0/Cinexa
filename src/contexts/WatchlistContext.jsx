import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';

const WatchlistContext = createContext(null);

function storageKey(userId) {
  return `cinexa-watchlist:${userId || 'guest'}`;
}

export function WatchlistProvider({ children }) {
  const { user } = useAuth();
  const key = storageKey(user?.id);
  const [items, setItems] = useState([]);

  // Load whenever the signed-in user changes (keeps lists separate per account)
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key)) || [];
      setItems(saved);
    } catch {
      setItems([]);
    }
  }, [key]);

  const persist = useCallback((next) => {
    setItems(next);
    window.localStorage.setItem(key, JSON.stringify(next));
  }, [key]);

  const isInWatchlist = useCallback(
    (id) => items.some((m) => m.id === id),
    [items]
  );

  const addToWatchlist = useCallback((movie) => {
    persist([movie, ...items.filter((m) => m.id !== movie.id)]);
  }, [items, persist]);

  const removeFromWatchlist = useCallback((id) => {
    persist(items.filter((m) => m.id !== id));
  }, [items, persist]);

  const toggleWatchlist = useCallback((movie) => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  }, [isInWatchlist, addToWatchlist, removeFromWatchlist]);

  const value = useMemo(() => ({
    items,
    isInWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
  }), [items, isInWatchlist, addToWatchlist, removeFromWatchlist, toggleWatchlist]);

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used inside WatchlistProvider');
  return ctx;
}
