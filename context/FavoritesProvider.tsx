'use client'

import { useLocalStorage } from "@/hooks/useLocalStorage";
import React, { createContext, useCallback, useContext } from "react";

interface FavoritesContextType {
    favorites: number[];
    toggleFavorite: (movieId: number) => void;
    isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useLocalStorage<number[]>('favoriteMovies' ,[]);

    const toggleFavorite = useCallback((movieId: number) => {
        setFavorites(prevFavorites => {
        if (prevFavorites.includes(movieId)) {
            // Remove from favorites
            return prevFavorites.filter(id => id !== movieId);
        } else {
            // Add to favorites
            return [...prevFavorites, movieId];
        }
        });
    }, [setFavorites]);

    const isLoading = false;

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isLoading }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
}