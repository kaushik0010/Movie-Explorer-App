'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import MovieCard from './MovieCard';
import { useInView } from 'react-intersection-observer';
import { fetchMoviesAction } from '../actions';
import MovieCardSkeleton from './MovieCardSkeleton';

// Debounce hook to delay API calls
function useDebounce(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function MovieSearch({ initialMovies }: { initialMovies: Movie[] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [page, setPage] = useState(2);
  const [hasMore, setHasMore] = useState(true);
  const { ref, inView } = useInView();

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // State management for UI feedback
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState(searchParams.get('query') || '');
  const debouncedQuery = useDebounce(query, 500);

  const loadMoreMovies = useCallback(async () => {
    if (isFetchingMore) return;
    setIsFetchingMore(true);

    try {
      const nextMovies = await fetchMoviesAction({ page, query: debouncedQuery });
      if (nextMovies.length > 0) {
        setMovies((prev) => [...prev, ...nextMovies]);
        setPage((prev) => prev + 1);
      } else {
        setHasMore(false);
      }
    } finally {
      setIsFetchingMore(false);
    }

  }, [page, debouncedQuery, isFetchingMore]);

  // Effect for infinite scroll
  useEffect(() => {
    if (inView && hasMore && !isLoading && !isFetchingMore) {
      loadMoreMovies();
    }
  }, [inView, hasMore, isLoading, loadMoreMovies, isFetchingMore]);

  // Effect for handling new search queries
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (debouncedQuery) {
      params.set('query', debouncedQuery);
    } else {
      params.delete('query');
    }
    router.replace(`${pathname}?${params.toString()}`);


    setIsLoading(true);
    setMovies([]);
    setError(null);
    setPage(1);
    setHasMore(true);

    fetchMoviesAction({ page: 1, query: debouncedQuery })
      .then((newMovies) => {
        setMovies(newMovies);
        setPage(2);
        setHasMore(newMovies.length > 0);
      })
      .catch(() => {
        setError("Failed to load movies. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });

  }, [debouncedQuery, pathname, router]);


  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie..."
        className="w-full p-2 mb-8 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, i) => <MovieCardSkeleton key={i} />)}
        </div>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400 mt-8">No movies found for "{query}".</p>
      )}

      {/* Spinner for infinite scroll loading */}
      {isFetchingMore && hasMore && (
        <div className="flex justify-center items-center p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      )}

      {!hasMore && movies.length > 0 && !isLoading && (
        <p className="text-center text-gray-400 mt-8">You've reached the end!</p>
      )}
      
      <div ref={ref} className="h-10" />
    </div>
  );
}