import { Link } from 'react-router-dom';
import { Star, Calendar, ArrowRight } from 'lucide-react';
import { Movie } from '../data/movies';

interface MovieCardProps {
  movie: Movie;
  isFavorite?: boolean;
}

export default function MovieCard({ movie, isFavorite }: MovieCardProps) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className={`group relative overflow-hidden rounded-2xl border bg-neutral-900 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-500/10 ${
        isFavorite ? 'border-rose-500/50' : 'border-neutral-800'
      }`}
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-neutral-800">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {isFavorite && (
          <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-white shadow-lg backdrop-blur-sm">
            <Star className="h-4 w-4 fill-white" />
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {movie.genre.slice(0, 2).map((g) => (
            <span key={g} className="rounded-md bg-neutral-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              {g}
            </span>
          ))}
        </div>
        <h3 className="line-clamp-1 text-lg font-bold transition group-hover:text-rose-500">{movie.title}</h3>
        <div className="mt-2 flex items-center justify-between text-sm text-neutral-400">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{movie.year}</span>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="h-3.5 w-3.5 fill-yellow-500" />
            <span className="font-bold">{movie.rating}</span>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-rose-500/0 opacity-0 transition-all duration-300 group-hover:bg-rose-500/10 group-hover:opacity-100">
        <span className="translate-y-4 rounded-full bg-rose-600 p-3 text-white shadow-xl transition-transform duration-300 group-hover:translate-y-0">
          <ArrowRight className="h-6 w-6" />
        </span>
      </div>
    </Link>
  );
}
