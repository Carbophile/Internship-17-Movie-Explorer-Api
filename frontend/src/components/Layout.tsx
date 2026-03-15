import { Link, NavLink, Outlet } from 'react-router-dom';
import { Film, Heart } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-rose-500/30">
      <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-rose-500 transition hover:text-rose-400">
            <Film className="h-6 w-6" />
            <span>MovieExplorer</span>
          </Link>
          <div className="flex items-center gap-6">
            <NavLink to="/movies" className={({ isActive }) => `text-sm font-medium transition hover:text-rose-400 ${isActive ? 'text-rose-500' : 'text-neutral-400'}`}>
              Movies
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => `flex items-center gap-1.5 text-sm font-medium transition hover:text-rose-400 ${isActive ? 'text-rose-500' : 'text-neutral-400'}`}>
              <Heart className="h-4 w-4" />
              <span>Favorites</span>
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
