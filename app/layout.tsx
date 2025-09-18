import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/context/AuthProvider";
import Navbar from "./components/Navbar";
import { FavoritesProvider } from "@/context/FavoritesProvider";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Movie Explorer',
  description: 'Explore your favorite movies',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          <FavoritesProvider>
            <Navbar />
            {children}
          </FavoritesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
