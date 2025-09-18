import { NextResponse } from 'next/server';

async function getMovieDetails(ids: number[]): Promise<Movie[]> {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
    },
  };

  const moviePromises = ids.map(id =>
    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
      .then(res => res.ok ? res.json() : null)
  );
  
  const movies = await Promise.all(moviePromises);
  return movies.filter((movie): movie is Movie => movie !== null);
}

export async function POST(request: Request) {
  try {
    const { movieIds } = await request.json();

    if (!movieIds || !Array.isArray(movieIds)) {
      return NextResponse.json({ message: 'Movie IDs are required' }, { status: 400 });
    }

    const movies = await getMovieDetails(movieIds);
    return NextResponse.json(movies);
    
  } catch (error) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}