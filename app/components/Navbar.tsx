import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]/options';
import LogoutButton from './LogoutButton';

export default async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-4 shadow-lg relative">
      <div className="container mx-auto flex justify-between items-center max-w-7xl">
        {/* Logo/Brand */}
        <Link 
          href="/" 
          className="text-2xl font-bold flex items-center space-x-2 hover:scale-105 transition-transform duration-200"
        >
          <span className="text-3xl">🎬</span>
          <span className="hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
            Movie Explorer
          </span>
        </Link>

        {/* Navigation Items */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          {session ? (
            <>
              <Link 
                href="/favorites" 
                className="flex items-center space-x-1 hover:text-amber-300 transition-colors duration-200 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                <span className="hidden xs:inline">My Favorites</span>
              </Link>
              
              <div className="flex items-center space-x-2 sm:space-x-4 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2 sm:px-4">
                <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-white font-semibold text-sm sm:text-base">
                  {session.user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <p className="text-sm hidden sm:block">Hi, {session.user?.name?.split(' ')[0]}</p>
                <div className="h-5 w-px bg-white/30"></div>
                <LogoutButton />
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link 
                href="/login" 
                className="px-3 py-2 sm:px-4 sm:py-2 rounded-md hover:bg-white/10 transition-colors duration-200 hover:text-amber-200 text-sm sm:text-base"
              >
                Login
              </Link>
              <Link 
                href="/register" 
                className="px-3 py-2 sm:px-4 sm:py-2 bg-amber-500 text-gray-900 font-medium rounded-md hover:bg-amber-400 transition-colors duration-200 shadow-md hover:shadow-lg text-sm sm:text-base"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
      
      {/* Subtle animation element */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-rose-400 opacity-80"></div>
    </nav>
  );
}