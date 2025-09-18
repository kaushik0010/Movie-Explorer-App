'use client';

import { useFavorites } from '@/context/FavoritesProvider';
import { useSession } from 'next-auth/react';

const HeartIcon = ({ isFavorited }: { isFavorited: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill={isFavorited ? 'currentColor' : 'none'}
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"
    />
  </svg>
);

export default function FavoriteButton({ movieId }: { movieId: number }) {
  const { data: session } = useSession();
  const { favorites, toggleFavorite, isLoading } = useFavorites();
  const isFavorited = favorites.includes(movieId);

  if (!session) return null; 

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    e.stopPropagation();
    toggleFavorite(movieId);
  };

  return (
    <div className="relative group">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className="text-red-500 hover:scale-110 transition-transform duration-200 disabled:opacity-50"
        aria-label="Toggle Favorite"
      >
        <HeartIcon isFavorited={isFavorited} />
      </button>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        {isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
      </div>
    </div>
  );
}