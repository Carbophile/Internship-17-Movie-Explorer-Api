import { useState, useEffect } from 'react';
import { movies, Movie } from '../data/movies';

export function useFetchMovies() {
  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setData(movies);
        setLoading(false);
      } catch {
        setError("Failed to load movies");
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading, error };
}
