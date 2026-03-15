import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  description: string;
  poster: string;
  genres: Genre[];
}

export const movieService = {
  getMovies: async (search?: string, sort?: string, genre?: string) => {
    const response = await api.get<Movie[]>('/movies', {
      params: { search, sort, genre },
    });
    return response.data;
  },
  getMovie: async (id: number) => {
    const response = await api.get<Movie>(`/movies/${id}`);
    return response.data;
  },
};

export const genreService = {
  getGenres: async () => {
    const response = await api.get<Genre[]>('/genres');
    return response.data;
  },
};

export const favoriteService = {
  getFavorites: async () => {
    const response = await api.get<{ movie: Movie }[]>('/favorites');
    return response.data.map(f => f.movie);
  },
  addFavorite: async (movieId: number) => {
    const response = await api.post('/favorites', { movieId });
    return response.data;
  },
  removeFavorite: async (movieId: number) => {
    const response = await api.delete(`/favorites/${movieId}`);
    return response.data;
  },
};
