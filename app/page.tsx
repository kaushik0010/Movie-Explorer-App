import Link from "next/link";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-grow flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Discover Your Next
            <span className="block bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-transparent mt-3">
              Favorite Movie
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Movie Explorer is your ultimate guide to the world of cinema. Browse, search, and save thousands of movies from the TMDB database.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/movies"
              className="bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold px-8 py-4 rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
            >
              Explore Movies Now
            </Link>
          </div>
          
          {/* Stats section */}
          <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-amber-400">10K+</div>
              <div className="text-gray-400 text-sm">Movies</div>
            </div>
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-rose-400">Daily</div>
              <div className="text-gray-400 text-sm">Updates</div>
            </div>
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="text-2xl font-bold text-purple-400">Free</div>
              <div className="text-gray-400 text-sm">To Use</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <div className="flex-shrink-0">
        <FeatureSection />
      </div>

      {/* Footer - will stick to bottom */}
      <div className="flex-shrink-0">
        <Footer />
      </div>
    </div>
  );
}