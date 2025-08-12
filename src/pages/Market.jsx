import React, { useState, useEffect, useRef } from "react";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { indianStocks } from '../data/data.js';

const Market = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef(null);

  // Filter suggestions based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const filtered = indianStocks.filter(stock =>
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSuggestions(filtered);
    setShowDropdown(filtered.length > 0);
    setSelectedIndex(-1);
  }, [searchQuery]);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showDropdown) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleSelectSuggestion(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        break;
    }
  };

  // Handle suggestion selection
  const handleSelectSuggestion = (stock) => {
    setSearchQuery(stock.name);
    setShowDropdown(false);
    setSuggestions([]);
    // Navigate to stock details page
    window.location.href = `/markets/${stock.symbol}`;
  };

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelectSuggestion(suggestions[0]);
    }
  };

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
        <div className="max-w-4xl mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl lg:text-6xl font-serif text-white font-normal mb-6">
              Market Explorer
            </h1>
            <p className="text-xl text-gray-300 font-sans font-light max-w-2xl mx-auto">
              Search for stocks, cryptocurrencies, and other financial instruments to track their performance and get real-time market data.
            </p>
          </div>

          {/* Search Section */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="relative" ref={searchRef}>
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search for stocks, cryptocurrencies, or symbols (e.g., Reliance, TCS, HDFC)..."
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
                />
                
                {/* Autocomplete Dropdown */}
                {showDropdown && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto">
                    {suggestions.map((stock, index) => (
                      <div
                        key={stock.symbol}
                        onClick={() => handleSelectSuggestion(stock)}
                        className={`px-4 py-3 cursor-pointer transition-all duration-200 ${
                          index === selectedIndex 
                            ? 'bg-orange-500/20 text-orange-300' 
                            : 'text-white hover:bg-white/10'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium">{stock.name}</div>
                            <div className="text-sm text-gray-400">{stock.symbol}</div>
                          </div>
                          <div className="text-xs text-gray-500">NSE</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Search Market</span>
                </button>
              </div>
            </form>

            {/* Quick Search Suggestions */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-white font-semibold text-lg mb-4">Popular Searches</h3>
              <div className="flex flex-wrap gap-3">
                {['RELIANCE.NS', 'TCS.NS', 'INFY.NS', 'HDFCBANK.NS', 'ICICIBANK.NS'].map((symbol) => {
                  const stock = indianStocks.find(s => s.symbol === symbol);
                  return (
                    <button
                      key={symbol}
                      onClick={() => handleSelectSuggestion(stock)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white font-medium transition-all duration-300 hover:border-orange-400"
                    >
                      {stock.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Market Stats Preview */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center">
              <div className="text-orange-400 text-3xl mb-2">📈</div>
              <h3 className="text-white font-semibold text-lg mb-2">Market Cap</h3>
              <p className="text-gray-400 text-sm">$2.5T+</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center">
              <div className="text-orange-400 text-3xl mb-2">💰</div>
              <h3 className="text-white font-semibold text-lg mb-2">Daily Volume</h3>
              <p className="text-gray-400 text-sm">$150B+</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center">
              <div className="text-orange-400 text-3xl mb-2">🌍</div>
              <h3 className="text-white font-semibold text-lg mb-2">Global Markets</h3>
              <p className="text-gray-400 text-sm">50+ Countries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Market; 