'use server';

export async function fetchMoviesAction({ page = 1, query = '' }: { page: number, query?: string }): Promise<Movie[]> {
    const options = query
        ? {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
            }
        }
        : {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`
            },
            next: { revalidate: 3600 }
        };

    const url = query
        ? `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&page=${page}`
        : `https://api.themoviedb.org/3/movie/popular?page=${page}`;

    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            throw new Error('Failed to fetch movies from TMDB');
        }
        const data = await res.json();
        return data.results || [];
    } catch (error) {
        console.error(error);
        return [];
    }
}