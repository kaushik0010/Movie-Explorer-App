import MovieSearch from "../components/MovieSearch";

interface ApiResponse {
  results: Movie[];
}

async function fetchMovies(url: string): Promise<ApiResponse> {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
    },
    cache: 'no-store' as RequestCache
  };

  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      console.error('Failed to fetch movies:', await res.text());
      throw new Error('Failed to fetch movies');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    throw new Error('Failed to fetch movies');
  }
}

export default async function MoviesPage({
  searchParams,
}: {
  searchParams?: { query?: string };
}) {
  const query = searchParams?.query || '';
  
  const url = query
    ? `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`
    : 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';

  const data = await fetchMovies(url);
  const initialMovies = data.results;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
            Discover Movies
          </h1>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            Explore our vast collection of movies from popular hits to hidden gems
          </p>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 mb-8">
          <MovieSearch initialMovies={initialMovies} />
        </div>
      </div>
    </div>
  );
}