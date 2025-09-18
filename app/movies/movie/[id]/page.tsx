import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import FavoriteButton from '@/app/components/FavoriteButton';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  genres: { id: number; name: string }[];
  runtime: number;
}

async function getMovieDetails(id: string): Promise<MovieDetails | null> {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
    },
    next: { revalidate: 86400 } // 24 hours in seconds
  };
  
  try {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Failed to fetch movie details:", error);
    return null;
  }
}

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/login');
  }

  const movie = await getMovieDetails(params.id);

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-semibold mb-4">Movie not found</h2>
          <p className="text-gray-400">The movie you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster Image */}
            <div className="md:w-1/3 flex-shrink-0">
              <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={imageUrl}
                  alt={movie.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority 
                />
              </div>
            </div>
            
            {/* Movie Details */}
            <div className="md:w-2/3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-300 to-rose-300 bg-clip-text text-transparent">
                  {movie.title}
                </h1>
                <FavoriteButton movieId={movie.id} />
              </div>
              
              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-sm">
                  {new Date(movie.release_date).getFullYear()}
                </span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
                {movie.genres.map(genre => (
                  <span key={genre.id} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                    {genre.name}
                  </span>
                ))}
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-2 bg-gray-700/50 px-4 py-2 rounded-lg">
                  <span className="text-amber-400 text-xl">⭐</span>
                  <span className="text-xl font-semibold">
                    {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                  </span>
                  <span className="text-gray-400">/ 10</span>
                </div>
              </div>
              
              {/* Overview */}
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-4 text-gray-200">Overview</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.overview}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}