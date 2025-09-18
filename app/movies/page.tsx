import MovieSearch from "../components/MovieSearch";

// The interfaces remain the same
interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}
interface ApiResponse {
  results: Movie[];
}

// This function can be reused by both initial load and search
async function fetchMovies(url: string): Promise<ApiResponse> {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
    },
    // Use no-store to ensure data is fresh for SSR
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

// The Page component now accepts searchParams
export default async function MoviesPage({
  searchParams,
}: {
  searchParams?: { query?: string };
}) {
  const query = searchParams?.query || '';
  let initialMovies: Movie[] = [];

  // Conditional data fetching on the server
  if (query) {
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`;
    const data = await fetchMovies(url);
    initialMovies = data.results;
  } else {
    const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';
    const data = await fetchMovies(url);
    initialMovies = data.results;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Movies</h1>
      <MovieSearch initialMovies={initialMovies} />
    </div>
  );
}