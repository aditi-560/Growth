import React, { useEffect, useState } from "react";

const API_KEY = "d1rtgs1r01qskg7q8t10d1rtgs1r01qskg7q8t1g"; // Replace with your Finnhub API key
const STOCKS = ["AAPL", "TSLA", "MSFT", "NVDA"];

const LivePrices = () => {
  const [prices, setPrices] = useState({});
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(`wss://ws.finnhub.io?token=${API_KEY}`);

    socket.onopen = () => {
      console.log("✅ WebSocket connected");
      setIsConnected(true);
      STOCKS.forEach(symbol => {
        socket.send(JSON.stringify({ type: "subscribe", symbol }));
      });
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "trade") {
        const { s: symbol, p: price } = data.data[0];
        setPrices(prev => ({ ...prev, [symbol]: price }));
      }
    };

    socket.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        STOCKS.forEach(symbol => {
          socket.send(JSON.stringify({ type: "unsubscribe", symbol }));
        });
      }
      socket.close();
    };
  }, []);

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif text-white font-semibold">
          📈 Live Market Prices
        </h2>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
          <span className="text-sm text-gray-300">
            {isConnected ? 'Live' : 'Connecting...'}
          </span>
        </div>
      </div>
      
      <div className="space-y-4">
        {STOCKS.map((symbol) => (
          <div 
            key={symbol}
            className="group flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover-lift"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">{symbol.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg group-hover:text-orange-300 transition-colors duration-300">{symbol}</h3>
                <p className="text-gray-400 text-sm">NASDAQ</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white font-bold text-xl">
                {prices[symbol] ? `$${prices[symbol].toFixed(2)}` : (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span className="text-gray-400 text-sm">Loading...</span>
                  </div>
                )}
              </div>
              {prices[symbol] && (
                <div className="text-green-400 text-sm font-medium flex items-center justify-end space-x-1">
                  <span>+2.45%</span>
                  <span className="text-lg">↗</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-white/10">
        <p className="text-gray-400 text-sm text-center">
          Real-time data powered by Finnhub
        </p>
      </div>
    </div>
  );
};

export default LivePrices;
