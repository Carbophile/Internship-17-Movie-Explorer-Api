import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Star, Clock, Calendar, Heart, Share2, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { movieService, favoriteService } from '../services/api';

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: movie, isLoading: loading } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => movieService.getMovie(Number(id)),
    enabled: !!id,
  });

  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: favoriteService.getFavorites,
  });

  const isFavorite = favorites.some((f) => f.id === Number(id));

  const toggleFavorite = useMutation({
    mutationFn: () => 
      isFavorite 
        ? favoriteService.removeFavorite(Number(id)) 
        : favoriteService.addFavorite(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  const handleShare = async () => {
    if (!movie) return;
    const shareData = {
      title: movie.title,
      text: `Check out ${movie.title} on MovieExplorer!`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-rose-500" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Movie not found</h2>
        <button onClick={() => navigate('/movies')} className="text-rose-500 hover:underline">
          Back to list
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <button
        onClick={() => navigate(-1)}
        className="group mb-8 flex items-center gap-2 text-neutral-400 transition hover:text-white"
      >
        <ChevronLeft className="h-5 w-5 transition group-hover:-translate-x-1" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="sticky top-24 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 shadow-2xl">
            <img src={movie.poster} alt={movie.title} className="w-full object-cover" />
            <button
              onClick={() => toggleFavorite.mutate()}
              className={`absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition-all active:scale-90 ${
                isFavorite 
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40' 
                  : 'bg-neutral-950/50 text-white hover:bg-neutral-950/80'
              }`}
            >
              <Heart className={`h-6 w-6 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span key={g.id} className="rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-rose-500">
                  {g.name}
                </span>
              ))}
            </div>
            <h1 className="text-5xl font-black lg:text-7xl">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-neutral-400">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                <span className="text-xl font-bold text-white">{movie.rating}</span>
                <span className="text-sm">/ 10</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{movie.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>142 min</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Storyline</h2>
            <p className="text-lg leading-relaxed text-neutral-400">
              {movie.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => toggleFavorite.mutate()}
              className={`flex items-center gap-2 rounded-2xl px-8 py-4 font-bold transition active:scale-95 ${
                isFavorite 
                  ? 'bg-neutral-800 text-white hover:bg-neutral-700' 
                  : 'bg-rose-600 text-white hover:bg-rose-700 shadow-xl shadow-rose-600/20'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-white' : ''}`} />
              <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 rounded-2xl bg-neutral-900 border border-neutral-800 px-8 py-4 font-bold transition hover:bg-neutral-800 active:scale-95"
            >
              <Share2 className="h-5 w-5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
