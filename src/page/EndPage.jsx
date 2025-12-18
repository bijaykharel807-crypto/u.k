import React from 'react';


const HERO_STORY = {
  title: "Norris third as title rival Piastri takes Qatar sprint pole",
  summary: "Lando Norris qualifies only third for the sprint race at the Qatar Grand Prix - on the weekend the McLaren driver could clinch his first world title.",
  time: "11 hrs ago",
  category: "Formula 1",
  image: "https://ichef.bbci.co.uk/ace/standard/800/cpsprodpb/1799/live/dcef46e0-cc89-11f0-a096-3b5ec58233e6.jpg.webp" 
};

const BOTTOM_STORIES = [
  {
    title: "Have Liverpool missed out on chance to sign Guehi?",
    image: "https://ichef.bbci.co.uk/news/480/cpsprodpb/3340/live/687f9b90-cc87-11f0-a096-3b5ec58233e6.jpg.webp", 
    time: "4 hrs ago",
    category: "Football"
  },
  {
    title: "What's going on with fan disorder at European games?",
    image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=600&auto=format&fit=crop", 
    time: "6 hrs ago",
    category: "European Football"
  },
  {
    title: "France star Dupont returns after eight months out",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop", 
    time: "2 hrs ago",
    category: "Rugby Union"
  }
];

const SIDEBAR_STORIES = [
  {
    title: "Oxford out of drop zone after fine win over Ipswich",
    summary: "Przemyslaw Placheta's superb solo goal gives Oxford United an impressive victory over Ipswich Town in the Championship.",
    image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?q=80&w=600&auto=format&fit=crop", // Football Match
    time: "5 hrs ago",
    category: "Championship"
  },
  {
    title: "Bears beat Eagles to extend winning streak to five",
    summary: "The Chicago Bears win 24-15 in Philadelphia to strengthen their position at the top of a competitive NFC North table.",
    time: "8 hrs ago",
    category: "American Football"
  },
  {
    title: "How a Welsh school helped make a Springbok",
    summary: "Sacha Feinberg-Mngomezulu is a world rugby champion, but he recounts the days...",
    time: "17 hrs ago",
    category: "Rugby Union"
  }
];



const MetaData = ({ time, category }) => (
  <div className="flex items-center text-xs text-gray-500 mt-3 font-medium">
    <span className="flex items-center gap-1">
      
      <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/></svg>
      {time}
    </span>
    {category && (
      <>
        <span className="mx-2 text-gray-300">|</span>
        <a href="#" className="hover:underline hover:text-[#B80000] text-gray-600">
          {category}
        </a>
      </>
    )}
  </div>
);
 function EndPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#202224] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
    
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          
          <div className="lg:col-span-3 flex flex-col gap-8">
            
            
            <div className="flex flex-col md:flex-row gap-6">
              

              <div className="md:w-[35%] flex flex-col pt-1">
                <h1 className="text-3xl font-bold leading-tight hover:text-[#B80000] cursor-pointer mb-3 text-gray-900">
                  {HERO_STORY.title}
                </h1>
                <p className="text-[#545658] text-[0.95rem] leading-relaxed mb-4">
                  {HERO_STORY.summary}
                </p>
                <MetaData time={HERO_STORY.time} category={HERO_STORY.category} />
              </div>
              
            
              <div className="md:w-[65%]">
                <div className="overflow-hidden w-full h-[350px] relative">
                  <img 
                    src={HERO_STORY.image} 
                    alt="Main Story" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
                  />
        
                  <div className="absolute bottom-2 left-2 bg-black/60 p-1.5 rounded">
                     <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                </div>
              </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              {BOTTOM_STORIES.map((story, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="aspect-[16/9] mb-3 overflow-hidden">
                    <img 
                      src={story.image} 
                      alt="" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-bold text-lg leading-snug group-hover:text-[#B80000] text-gray-900">
                    {story.title}
                  </h3>
                  
                  <MetaData time={story.time} category={story.category} />
                </div>
              ))}
            </div>

          </div>

          
          <div className="lg:col-span-1 border-l border-gray-200 pl-0 lg:pl-6">
            <div className="flex flex-col gap-6">
              
              {SIDEBAR_STORIES.map((story, idx) => (
                <div key={idx} className="group cursor-pointer border-b border-gray-100 pb-6 last:border-0">
                  
                  {story.image && (
                    <div className="mb-3 overflow-hidden h-40">
                       <img 
                         src={story.image} 
                         className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                         alt="Sidebar thumbnail"
                       />
                    </div>
                  )}
                  
                  <h3 className="font-bold text-lg leading-snug group-hover:text-[#B80000] mb-2 text-gray-900">
                    {story.title}
                  </h3>
                  
                  
                  <p className="text-sm text-[#545658] leading-relaxed mb-3">
                    {story.summary}
                  </p>
                  
                  <MetaData time={story.time} category={story.category} />
                </div>
              ))}
              
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

   export default EndPage