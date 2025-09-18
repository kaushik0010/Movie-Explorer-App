'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from '@/app/components/MovieCard';
import Link from 'next/link';
import MovieCardSkeleton from '@/app/components/MovieCardSkeleton';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useFavorites } from '@/context/FavoritesProvider';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const { status } = useSession();
  const router = useRouter();
  if (status === 'unauthenticated') {
    router.push('/login');
  }

  useEffect(() => {
    if (favorites.length > 0) {
      setIsLoading(true);
      axios.post('/api/movies/details', { movieIds: favorites })
        .then(res => {
          setMovies(res.data);
        })
        .catch(error => {
          console.error("Failed to fetch favorite movie details", error);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setMovies([]);
      setIsLoading(false);
    }
  }, [favorites]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
              My Favorites
            </h1>
            <p className="text-gray-400 mt-3">Loading your favorite movies...</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {Array.from({ length: favorites.length || 8 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
            My Favorites
          </h1>
          <p className="text-gray-400 mt-3">
            {movies.length > 0 
              ? `You have ${movies.length} favorite movie${movies.length !== 1 ? 's' : ''}`
              : 'Your personal movie collection'
            }
          </p>
        </div>
        
        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-amber-500/10 flex items-center justify-center">
              <span className="text-4xl text-amber-400">❤️</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-200 mb-3">No favorites yet</h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              You haven't added any movies to your favorites yet. Start building your personal collection!
            </p>
            <Link 
              href="/movies" 
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold rounded-lg hover:from-amber-600 hover:to-rose-600 transition-all duration-300"
            >
              Explore Movies
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}