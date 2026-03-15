import { Link } from 'react-router-dom';
import { PlayCircle, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-12 lg:py-24">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-black tracking-tighter sm:text-7xl lg:text-8xl">
          MOVIE <span className="text-rose-500">EXPLORER</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-neutral-400 sm:text-xl">
          Discover your next favorite cinematic masterpiece. Search, explore, and curate your personal collection of must-watch films.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          to="/movies"
          className="group flex items-center justify-center gap-2 rounded-full bg-rose-600 px-8 py-4 text-lg font-semibold transition hover:bg-rose-700 active:scale-95"
        >
          <PlayCircle className="h-6 w-6 transition group-hover:scale-110" />
          <span>Explore Movies</span>
        </Link>
        <Link
          to="/favorites"
          className="group flex items-center justify-center gap-2 rounded-full border-2 border-neutral-800 bg-neutral-900 px-8 py-4 text-lg font-semibold transition hover:bg-neutral-800 active:scale-95"
        >
          <Star className="h-6 w-6 text-yellow-500 transition group-hover:rotate-12" />
          <span>My Favorites</span>
        </Link>
      </div>

      <div className="grid w-full grid-cols-1 gap-8 pt-12 sm:grid-cols-3">
        {[
          { title: "Smart Search", desc: "Instantly find movies with our lighting-fast search engine." },
          { title: "Detailed Info", desc: "Get all the details, from ratings to genres and cast." },
          { title: "Curated List", desc: "Save films you love to your personal favorites collection." }
        ].map((feature, i) => (
          <div key={i} className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-8">
            <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
            <p className="text-neutral-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
