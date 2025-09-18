'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import MovieCard from './MovieCard';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}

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
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  
  const [query, setQuery] = useState(searchParams.get('query') || '');
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debouncedQuery = useDebounce(query, 500); 

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (debouncedQuery) {
      params.set('query', debouncedQuery);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`, {scroll: false});

    const fetchMovies = async () => {
      if (debouncedQuery === '') {
        setMovies(initialMovies);
        setError(null);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        
        const res = await fetch(`/api/search?query=${debouncedQuery}`);
        if (!res.ok) throw new Error("Failed to fetch from API.");
        
        const data = await res.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Failed to fetch search results:", error);
        setError("Could not load movies. Please try again later.");
        setMovies([]);
      } finally {
            setIsLoading(false);
            setError(null);
        }
    };
    
    if (debouncedQuery !== (searchParams.get('query') || '')) {
       fetchMovies();
    }

  }, [debouncedQuery, pathname, replace, searchParams, initialMovies]);

  const renderContent = () => {
    if (isLoading) {
      return <p className="text-center text-gray-400">Searching...</p>;
    }
    if (error) {
      return <p className="text-center text-red-500">{error}</p>;
    }
    if (movies.length === 0 && query) {
      return <p className="text-center text-gray-400">No movies found for "{query}".</p>;
    }
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie..."
        className="w-full p-2 mb-8 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {renderContent()}
    </div>
  );
}