import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

interface MovieDetails {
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
  // 1. Protect the route
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/login');
  }

  // 2. Fetch the movie data
  const movie = await getMovieDetails(params.id);

  if (!movie) {
    return <div className="text-center mt-10">Movie not found.</div>;
  }

  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  // 3. Render the UI
  return (
    <div className="container mx-auto p-4 md:p-8 max-w-7xl">
      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3 flex-shrink-0">
          <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden">
             <Image
                src={imageUrl}
                alt={movie.title}
                fill
                style={{ objectFit: 'cover' }}
                priority 
             />
          </div>
        </div>
        <div className="md:w-2/3 mt-6 md:mt-0">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-400 text-lg mb-4">{new Date(movie.release_date).getFullYear()} · {movie.genres.map(g => g.name).join(', ')} · {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</p>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⭐</span>
              <span className="text-2xl font-semibold">
                {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
            </span>
              <span className="text-gray-400">/ 10</span>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}