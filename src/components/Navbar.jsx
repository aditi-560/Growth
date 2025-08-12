import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigateTo = (path) => {
    window.location.href = path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-white font-serif text-xl font-semibold">
              GrowFuture
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigateTo('/market')}
              className="text-white hover:text-orange-300 transition-colors duration-300 font-medium"
            >
              Market
            </button>
            <a 
              href="#traders" 
              className="text-white hover:text-orange-300 transition-colors duration-300 font-medium"
            >
              Online Traders
            </a>
            <a 
              href="#learn" 
              className="text-white hover:text-orange-300 transition-colors duration-300 font-medium"
            >
              Learn
            </a>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-white hover:text-orange-300 transition-colors duration-300 font-medium">
                Login
              </button>
              <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                Sign Up
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-orange-300 transition-colors duration-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col space-y-4 pt-4">
              <button 
                onClick={() => navigateTo('/market')}
                className="text-white hover:text-orange-300 transition-colors duration-300 font-medium text-left"
              >
                Market
              </button>
              <a 
                href="#traders" 
                className="text-white hover:text-orange-300 transition-colors duration-300 font-medium"
              >
                Online Traders
              </a>
              <a 
                href="#learn" 
                className="text-white hover:text-orange-300 transition-colors duration-300 font-medium"
              >
                Learn
              </a>
              <div className="flex flex-col space-y-2 pt-2">
                <button className="px-4 py-2 text-white hover:text-orange-300 transition-colors duration-300 font-medium text-left">
                  Login
                </button>
                <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-medium transition-all duration-300 transform hover:scale-105 w-fit">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 