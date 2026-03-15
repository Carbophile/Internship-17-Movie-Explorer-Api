import { Link } from 'react-router-dom';
import { Ghost, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-8 text-center animate-in fade-in duration-500">
      <div className="relative">
        <Ghost className="h-32 w-32 text-neutral-800 animate-bounce" />
        <span className="absolute -top-4 -right-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-3xl font-black italic shadow-2xl">404</span>
      </div>
      
      <div className="space-y-4">
        <h1 className="text-4xl font-black sm:text-6xl">LOST IN <span className="text-rose-500">SPACE?</span></h1>
        <p className="mx-auto max-w-md text-lg text-neutral-400">
          This cinematic journey leads nowhere. The scene you're looking for was cut from the final edit.
        </p>
      </div>

      <Link
        to="/"
        className="flex items-center gap-2 rounded-full bg-neutral-900 border border-neutral-800 px-8 py-4 font-bold transition hover:bg-neutral-800 active:scale-95 shadow-xl"
      >
        <Home className="h-5 w-5" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
