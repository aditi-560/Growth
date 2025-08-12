import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "pub_61d51deafa8d4c7180e557bd104590b5"; // Your NewsData.io key
const NEWS_API = `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=finance,stock,market&language=en&category=business`;

const FinancialNews = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(NEWS_API);
      setArticles(response.data.results.slice(0, 8)); // Show top 8 articles
    } catch (error) {
      console.error("❌ Error fetching news:", error);
      setError("Failed to load news. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(); // Initial load
    const interval = setInterval(fetchNews, 300000); // Every 5 minutes
    return () => clearInterval(interval); // Cleanup
  }, []);

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d`;
  };

  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center justify-end mb-8">
        <div className="flex items-center space-x-2">
          <div className={`w-4 h-4 rounded-full ${!loading && !error ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`}></div>
          <span className="text-base text-gray-300">
            {loading ? 'Loading...' : error ? 'Error' : 'Live'}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex space-x-8 overflow-x-auto pb-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse flex-shrink-0 w-[500px]">
              <div className="h-8 bg-white/10 rounded mb-4"></div>
              <div className="h-10 bg-white/10 rounded mb-4"></div>
              <div className="h-6 bg-white/5 rounded w-4/5 mb-4"></div>
              <div className="h-5 bg-white/5 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-red-400 text-5xl mb-6">⚠️</div>
          <p className="text-gray-300 font-sans text-lg">{error}</p>
          <button 
            onClick={fetchNews}
            className="mt-6 px-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="flex space-x-8 overflow-x-auto pb-6 scrollbar-hide">
          {articles.map((article, index) => (
            <div 
              key={index}
              className="group flex-shrink-0 w-[500px] bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all duration-300 hover:border-white/20 hover-lift"
            >
              <a 
                href={article.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full"
              >
                {/* Text Content Section */}
                <div className="p-7">
                  {/* Header with source and time */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-white/10 px-4 py-2 rounded text-base text-gray-300">
                      {article.source_id || "Finance"}
                    </span>
                    <span className="text-gray-500 text-base">
                      {article.pubDate ? formatTimeAgo(article.pubDate) : "Now"}
                    </span>
                  </div>
                  
                  <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-orange-300 transition-colors duration-300 line-clamp-2 mb-4">
                    {article.title}
                  </h3>
                  
                  {article.description && (
                    <p className="text-gray-400 text-base leading-relaxed line-clamp-4 mb-5">
                      {article.description}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-orange-400 text-base font-medium">
                      Read More →
                    </span>
                    <span className="text-gray-500 text-sm">
                      {article.source_id && `${article.source_id} • `}{article.pubDate ? formatTimeAgo(article.pubDate) : "Now"}
                    </span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-8 pt-6 border-t border-white/10">
        <p className="text-gray-400 text-base text-center">
          Financial news powered by NewsData.io
        </p>
      </div>
    </div>
  );
};

export default FinancialNews;
