import React, { useState, useEffect } from "react";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { indianStocks } from '../data/data.js';

const MarketDetails = () => {
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [priceChange, setPriceChange] = useState(0);
  const [priceChangePercent, setPriceChangePercent] = useState(0);

  useEffect(() => {
    // Get symbol from URL
    const pathParts = window.location.pathname.split('/');
    const symbol = pathParts[pathParts.length - 1];
    
    // Find stock data
    const stock = indianStocks.find(s => s.symbol === symbol);
    
    if (stock) {
      setStockData(stock);
      // Simulate live price data
      const basePrice = Math.random() * 1000 + 100;
      const change = (Math.random() - 0.5) * 50;
      setCurrentPrice(basePrice + change);
      setPriceChange(change);
      setPriceChangePercent((change / basePrice) * 100);
    }
    
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!stockData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Stock not found</div>
      </div>
    );
  }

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
      <div className="relative z-10 pt-20 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-serif text-white font-normal mb-2">
                  {stockData.name}
                </h1>
                <p className="text-gray-400 text-lg">{stockData.symbol}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  ₹{currentPrice.toFixed(2)}
                </div>
                <div className={`text-lg font-semibold ${
                  priceChange >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePercent.toFixed(2)}%)
                </div>
              </div>
            </div>
            
            {/* Live indicator */}
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">Live</span>
            </div>
          </div>

          {/* Stock Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Price Chart Placeholder */}
            <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-white font-semibold text-xl mb-4">Price Chart</h3>
              <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
                <div className="text-gray-400 text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p>Chart will be displayed here</p>
                  <p className="text-sm">Real-time price data integration</p>
                </div>
              </div>
            </div>

            {/* Stock Info */}
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-white font-semibold text-xl mb-4">Stock Information</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Market Cap</span>
                    <span className="text-white">₹2,45,678 Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Volume</span>
                    <span className="text-white">1,23,45,678</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">52W High</span>
                    <span className="text-white">₹1,250.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">52W Low</span>
                    <span className="text-white">₹850.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">P/E Ratio</span>
                    <span className="text-white">25.6</span>
                  </div>
                </div>
              </div>

              {/* Trading Actions */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-white font-semibold text-xl mb-4">Trading Actions</h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300">
                    Buy {stockData.symbol}
                  </button>
                  <button className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300">
                    Sell {stockData.symbol}
                  </button>
                  <button className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-300">
                    Add to Watchlist
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-white font-semibold text-xl mb-4">Company Overview</h3>
              <p className="text-gray-300 leading-relaxed">
                {stockData.name} is one of India's leading companies with a strong market presence. 
                The company has shown consistent growth and remains a favorite among investors.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-white font-semibold text-xl mb-4">Recent News</h3>
              <div className="space-y-3">
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">Q3 Results Exceed Expectations</p>
                  <p className="text-gray-400 text-xs">2 hours ago</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">New Product Launch Announced</p>
                  <p className="text-gray-400 text-xs">1 day ago</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">Strategic Partnership Formed</p>
                  <p className="text-gray-400 text-xs">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MarketDetails; 