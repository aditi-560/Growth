import LivePrices from '../components/LivePrices'
import FinancialNews from '../components/FinancialNews'
import LearnPage from '../components/LearnPage'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Background wavy shapes */}
      <div className="absolute inset-0">
        {/* Top left wavy shape */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg
            viewBox="0 0 1200 800"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f7931e" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path
              d="M0,100 Q300,50 600,150 T1200,200 L1200,800 L0,800 Z"
              fill="url(#gradient1)"
              className="animate-pulse"
            />
          </svg>
        </div>
        
        {/* Bottom left wavy shape */}
        <div className="absolute bottom-0 left-0 w-full h-full">
          <svg
            viewBox="0 0 1200 800"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="gradient2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#f7931e" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0,600 Q300,700 600,650 T1200,700 L1200,800 L0,800 Z"
              fill="url(#gradient2)"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>

      {/* Cosmic dust particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-8 pt-20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-white space-y-6">
            <h1 className="text-6xl lg:text-7xl font-serif font-normal leading-tight">
              Grow Your Future
            </h1>
            <h2 className="text-4xl lg:text-5xl font-serif font-normal leading-tight">
              With US
            </h2>
            <p className="text-lg lg:text-xl font-sans font-light leading-relaxed max-w-md">
              India's most trusted website with 100K trusted users. Grow your future now.
            </p>
          </div>

          {/* Call to action button */}
          <div className="flex justify-center lg:justify-start">
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Get Started !
            </button>
          </div>
        </div>
      </div>

      {/* Live Prices Section */}
      <div className="relative z-10 py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-serif text-white font-normal mb-4">
              Track Your Investments
            </h2>
            <p className="text-lg text-gray-300 font-sans font-light max-w-2xl mx-auto">
              Stay updated with real-time market data and make informed decisions for your financial future.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <LivePrices />
          </div>
        </div>
      </div>

      {/* Financial News Section */}
      <div className="relative z-10 py-20 px-20">
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-serif text-white font-normal mb-4">
              Financial News
            </h2>
            <p className="text-lg text-gray-300 font-sans font-light max-w-2xl mx-auto">
              Stay informed with the latest financial news and market insights to make better investment decisions.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <FinancialNews />
          </div>
        </div>
      </div>

      {/* Learn Section */}
      <div className="relative z-10 py-20 px-20">
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-serif text-white font-normal mb-4">
              Learn to Grow with Us
            </h2>
            <p className="text-lg text-gray-300 font-sans font-light max-w-3xl mx-auto">
              Master the art of investing with our curated collection of educational videos. 
              From beginners to advanced strategies, learn from the best in the financial world.
            </p>
          </div>
          <LearnPage />
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Frame label (top left corner) */}
      <div className="absolute top-4 left-4 text-gray-400 text-sm font-mono">
        Frame 1
      </div>
    </div>
  )
}

export default Home;
