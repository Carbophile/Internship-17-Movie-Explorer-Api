import { useMemo } from 'react';
import { useFetchMovies } from '../hooks/useFetchMovies';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MovieCard from '../components/MovieCard';
import { HeartOff, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const { data: movies, loading } = useFetchMovies();
  const [favorites] = useLocalStorage<string[]>('favorites', []);

  const favoriteMovies = useMemo(() => {
    return movies.filter((movie) => favorites.includes(movie.id));
  }, [movies, favorites]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-rose-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-black tracking-tight">MY <span className="text-rose-500">FAVORITES</span></h1>
        <p className="text-neutral-400">Movies you've marked as your absolute favorites. Curate your perfect watchlist.</p>
      </div>

      {favoriteMovies.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {favoriteMovies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isFavorite={true}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[40vh] flex-col items-center justify-center space-y-6 text-center">
          <div className="rounded-full bg-neutral-900 p-8 text-neutral-600">
            <HeartOff className="h-16 w-16" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Your list is empty</h3>
            <p className="text-neutral-500 max-w-sm">Start exploring and tap the heart icon on movies you want to save for later.</p>
          </div>
          <Link 
            to="/movies"
            className="rounded-full bg-rose-600 px-8 py-3 font-bold text-white transition hover:bg-rose-700 active:scale-95 shadow-lg shadow-rose-600/20"
          >
            Go Explore
          </Link>
        </div>
      )}
    </div>
  );
}
