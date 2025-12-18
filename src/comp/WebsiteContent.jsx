
import { useState, useEffect } from "react";


const RSS_TO_JSON = "https://api.rss2json.com/v1/api.json?rss_url=";

const FEED_URLS = {
  Home: "http://feeds.bbci.co.uk/news/rss.xml",
  World: "http://feeds.bbci.co.uk/news/world/rss.xml",
  UK: "http://feeds.bbci.co.uk/news/uk/rss.xml",
  Business: "http://feeds.bbci.co.uk/news/business/rss.xml",
  Technology: "http://feeds.bbci.co.uk/news/technology/rss.xml",
  Science: "http://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
  Health: "http://feeds.bbci.co.uk/news/health/rss.xml",
  Entertainment: "http://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
};

 const WebsiteContent = () => {

  const [activeCategory, setActiveCategory] = useState("Home");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        
        const targetRSS = FEED_URLS[activeCategory];
        const apiUrl = `${RSS_TO_JSON}${targetRSS}`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        setArticles(data.items || []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchNews();
  }, [activeCategory]); 

  
const cleanText = (html) => html?.replace(/<[^>]+>/g, "") || "";

return (
  <div className="min-h-screen bg-gray-100 font-sans text-[#202224]">
    
    

    <div className="sticky top-0 z-50">
       
    </div>

    
    <main className="max-w-7xl mx-auto p-4 md:p-8">
      
      
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{activeCategory}</h1>
        {loading && <div className="w-5 h-5 border-2 border-red-600 border-t-transparent animate-spin rounded-full"></div>}
      </div>

      
      {loading && articles.length === 0 ? (
        <div className="h-96 flex items-center justify-center text-gray-500">
           Loading {activeCategory} news...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          
          {articles[0] && (
            <div className="md:col-span-2 relative group cursor-pointer bg-white shadow-sm hover:shadow-lg transition">
              <div className="h-64 md:h-96 overflow-hidden">
                <img
                  src={articles[0].enclosure?.link || articles[0].thumbnail || "https://placehold.co/800x600?text=BBC+News"}
                  alt="Main"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight drop-shadow-md">
                  {articles[0].title}
                </h2>
                <p className="text-white text-sm mt-3 line-clamp-2">
                  {cleanText(articles[0].description)}
                </p>
                <div className="mt-3 text-[#B80000] bg-white w-fit px-2 py-0.5 text-xs font-bold uppercase">
                  {activeCategory}
                </div>
              </div>
            </div>
          )}

          
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {articles.slice(1, 5).map((news, idx) => (
              <div key={idx} className="bg-white p-0 group cursor-pointer hover:shadow-md transition">
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={news.enclosure?.link || news.thumbnail || "https://placehold.co/400x300?text=News"}
                    alt="News"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#B80000] leading-snug">
                    {news.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    🕑 {new Date(news.pubDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            ))}
          </div>

          
          <div className="md:col-span-4 mt-8">
            <h3 className="text-xl font-bold text-gray-600 border-b border-gray-300 pb-2 mb-4">
              More from {activeCategory}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.slice(5, 14).map((news, idx) => (
                <div key={idx} className="group cursor-pointer border-b md:border-none pb-4 border-gray-200">
                  <div className="h-48 bg-gray-200 mb-3 overflow-hidden rounded-sm">
                       <img
                        src={news.enclosure?.link || news.thumbnail || "https://placehold.co/400x300?text=News"}
                        alt="News"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                  </div>
                  <h4 className="font-bold text-lg text-gray-800 group-hover:text-[#B80000] group-hover:underline leading-tight">
                    {news.title}
                  </h4>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {cleanText(news.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </main> 
  </div>
);
};


export default WebsiteContent;