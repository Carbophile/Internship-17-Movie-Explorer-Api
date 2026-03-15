import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, Loader2, Frown } from 'lucide-react';
import { useFetchMovies } from '../hooks/useFetchMovies';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MovieCard from '../components/MovieCard';

export default function Movies() {
  const { data: movies, loading, error } = useFetchMovies();
  const [favorites] = useLocalStorage<string[]>('favorites', []);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState<'title' | 'year' | 'rating'>('title');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [search]);

  const genres = useMemo(() => {
    const allGenres = movies.flatMap(m => m.genre);
    return ['All', ...new Set(allGenres)].sort();
  }, [movies]);

  const filteredAndSortedMovies = useMemo(() => {
    return movies
      .filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(debouncedSearch.toLowerCase());
        const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
        return matchesSearch && matchesGenre;
      })
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'year') return b.year - a.year;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [movies, debouncedSearch, sortBy, selectedGenre]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-rose-500" />
        <p className="text-neutral-400 font-medium animate-pulse">Scanning the cinema archives...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center space-y-4 text-center">
        <div className="rounded-full bg-red-500/10 p-6 text-red-500">
          <Frown className="h-16 w-16" />
        </div>
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-neutral-400">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="rounded-full bg-neutral-800 px-6 py-2 transition hover:bg-neutral-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-4xl font-black tracking-tight">EXPLORE <span className="text-rose-500">MOVIES</span></h1>
        
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500 group-focus-within:text-rose-500 transition-colors" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-neutral-800 bg-neutral-900 px-12 py-3 text-sm focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition sm:w-80"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-neutral-500" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'title' | 'year' | 'rating')}
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              <option value="title">Title (A-Z)</option>
              <option value="year">Newest First</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {filteredAndSortedMovies.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredAndSortedMovies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isFavorite={favorites.includes(movie.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[40vh] flex-col items-center justify-center space-y-4 text-center">
          <div className="rounded-full bg-neutral-900 p-8 text-neutral-600">
            <Search className="h-12 w-12" />
          </div>
          <h3 className="text-xl font-bold">No movies found</h3>
          <p className="text-neutral-500">We couldn't find any results for "{debouncedSearch}" in {selectedGenre}.</p>
          <button 
            onClick={() => { setSearch(''); setSelectedGenre('All'); }}
            className="text-rose-500 font-semibold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
