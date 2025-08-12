import React from "react";

const videos = [
  {
    id: "PHe0bXAIuk0",
    title: "Stock Market for Beginners | Full Course",
    description: "Master the fundamentals of stock market investing with this comprehensive guide for beginners.",
    duration: "2:15:30"
  },
  {
    id: "Z3Uj1EWjIns",
    title: "How to Invest in Stocks for Beginners",
    description: "Learn step-by-step strategies to start your investment journey in the stock market.",
    duration: "1:45:20"
  },
  {
    id: "d1WkzZ3z-xM",
    title: "Warren Buffett's 5 Rules for Investing",
    description: "Discover the timeless investment principles from the world's most successful investor.",
    duration: "1:20:15"
  },
  {
    id: "GwIo3gDZCVQ",
    title: "Stock Market Explained in Simple Words",
    description: "Understand complex market concepts explained in simple, easy-to-follow language.",
    duration: "1:05:45"
  },
  {
    id: "PHe0bXAIuk0",
    title: "Technical Analysis Masterclass",
    description: "Learn advanced chart reading and technical analysis techniques for better trading decisions.",
    duration: "1:55:10"
  },
  {
    id: "Z3Uj1EWjIns",
    title: "Portfolio Diversification Strategies",
    description: "Build a robust investment portfolio with proper diversification techniques.",
    duration: "1:30:25"
  }
];

const LearnPage = () => {
  const formatDuration = (duration) => {
    const [hours, minutes, seconds] = duration.split(':').map(Number);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m ${seconds}s`;
  };

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video, index) => (
          <div
            key={video.id + index}
            className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:border-white/20 hover-lift"
          >
            <div className="relative">
              <iframe
                width="100%"
                height="200"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full rounded-t-2xl"
              ></iframe>
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {formatDuration(video.duration)}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="p-6">
              <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-orange-300 transition-colors duration-300 line-clamp-2 mb-3">
                {video.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
                {video.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-orange-400 text-sm font-medium">
                  Watch Now →
                </span>
                <span className="text-gray-500 text-xs">
                  {formatDuration(video.duration)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-10 text-center">
        <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105 shadow-lg">
          Explore More Courses
        </button>
      </div>
    </div>
  );
};

export default LearnPage;
