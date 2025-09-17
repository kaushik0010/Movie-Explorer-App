import { FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaHeart } from 'react-icons/fa';
import { MdLocalMovies } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          
          {/* Brand section */}
          <div className="space-y-4 text-center md:text-left max-w-md">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <MdLocalMovies className="text-3xl text-amber-400" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
                Movie Explorer
              </span>
            </div>
            <p className="text-gray-400">
              Discover your next favorite movie with our extensive collection and personalized recommendations.
            </p>
            <div className="flex space-x-4 pt-2 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-200">
                <FaTwitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-200">
                <FaFacebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-200">
                <FaInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-200">
                <FaYoutube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-amber-300">Stay Updated</h3>
            <p className="text-gray-400 mb-4 max-w-xs">Subscribe for the latest movie updates.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button 
                type="submit" 
                className="px-4 py-2 bg-amber-500 text-gray-900 font-medium rounded-md hover:bg-amber-400 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 flex items-center">
            &copy; {new Date().getFullYear()} Movie Explorer. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Contact</a>
          </div>
        </div>

        {/* Made with love */}
        <div className="text-center mt-6 text-gray-500 text-sm flex items-center justify-center">
          <span>Made with</span>
          <FaHeart className="text-rose-500 mx-1" />
          <span>for movie lovers</span>
        </div>
      </div>
    </footer>
  );
}