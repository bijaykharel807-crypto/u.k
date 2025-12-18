import { Book } from 'lucide-react';
import React from 'react';


const MAIN_STORY = {
  title: "Nuns who ran away from care home to Alpine convent can stay - if they leave social media",
  summary: "The three nuns say they were taken out of the convent against their will and placed in a care home.",
  time: "13 hrs ago",
  category: "Europe",
  image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop" // Nuns placeholder
};

const BOTTOM_STORIES = [
  {
    title: "France to intercept small boats after pressure from UK",
    summary: "The change in policy comes after Prime Minister Sir Keir Starmer wrote to President Macron.",
    image: "https://images.unsplash.com/photo-1555861496-0666c8981751?q=80&w=600&auto=format&fit=crop", // Police/Boat
    time: "1 hr ago",
    category: "UK Politics"
  },
  {
    title: "UN panel says Israel operating 'de facto policy of torture'",
    summary: "Rights groups gave harrowing details about conditions in Israeli detention centres.",
    image: "https://images.unsplash.com/photo-1569437061241-a848be43cc82?q=80&w=600&auto=format&fit=crop", // Conflict/Rubble
    time: "2 hrs ago",
    category: "Middle East"
  },
  {
    title: "Thirteen killed in deadliest Israeli raid for months in southern Syria",
    summary: "Israel said it was targeting militants in the village of Beit Jinn, but Syria's foreign ministry denied this.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop", // Conflict
    time: "17 hrs ago",
    category: "Middle East"
  }
];

const SIDEBAR_STORIES = [
  {
    title: "Treasure hunt golden hare sold for £82k at auction",
    summary: "People from around the world tried to solve riddles to find the hare through the early 1980s.",
    image: "https://images.unsplash.com/photo-1615800001853-a3d58434d3dc?q=80&w=400&auto=format&fit=crop", // Golden object
    time: "16 hrs ago",
    category: "Beds, Herts & Bucks"
  },
  {
    title: "Olivia Dean wins refunds for fans after criticising Ticketmaster",
    summary: "The pop star took action after tickets for her US tour were resold for 14 times their original cost.",
    time: "22 hrs ago",
    category: "Culture"
  },
  {
    title: "Ex-president's daughter resigns over allegations she duped South Africans",
    summary: "Her resignation comes after reports she allegedly received a scholarship based on fake recount.",
    time: "17 hrs ago",
    category: "Africa"
  }
];



const TimeStamp = ({ time, category }) => (
  <div className="flex items-center text-xs text-gray-500 mt-3 font-medium">
    <span className="flex items-center gap-2">
      <span className="w-3 h-3 text-gray-400">🕒</span>
      {time}
    </span>
    {category && (
      <>
        <span className="mx-3 border-l border-gray-300 h-3"></span>
        <a href="#" className="hover:underline hover:text-[#B80000] text-gray-600">
          {category}
        </a>
      </>
    )}
  </div>
);

 function Banner() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#202224] p-4 md:p-8">
      <div className="max-w-[1280px] mx-auto">
        
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          
          <div className="lg:col-span-3 flex flex-col gap-8">
            
      
            <div className="flex flex-col md:flex-row gap-6">
              
              <div className="md:w-1/3 flex flex-col justify-start pt-2">
                <h1 className="text-3xl font-bold leading-tight hover:text-[#B80000] cursor-pointer mb-3">
                  {MAIN_STORY.title}
                </h1>
                <p className="text-[#545658] text-[0.95rem] leading-relaxed mb-4">
                  {MAIN_STORY.summary}
                </p>
                <TimeStamp time={MAIN_STORY.time} category={MAIN_STORY.category} />
              </div>
              
          
              <div className="md:w-2/3">
                <div className="overflow-hidden w-full h-full min-h-[300px]">
                  <img 
                    src={MAIN_STORY.image} 
                    alt="Main Story" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              {BOTTOM_STORIES.map((story, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="aspect-video mb-3 overflow-hidden">
                    <img 
                      src={story.image} 
                      alt="" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-bold text-lg leading-snug group-hover:text-[#B80000] mb-2">
                    {story.title}
                  </h3>
                  <p className="text-sm text-[#545658] leading-relaxed mb-3">
                    {story.summary}
                  </p>
                  <TimeStamp time={story.time} category={story.category} />
                </div>
              ))}
            </div>

          </div>

      
          <div className="lg:col-span-1 border-l border-gray-200 pl-0 lg:pl-6">
            <div className="flex flex-col gap-6">
              {SIDEBAR_STORIES.map((story, idx) => (
                <div key={idx} className="group cursor-pointer border-b border-gray-100 pb-6 last:border-0">
                  
                  {story.image && (
                    <div className="mb-3 overflow-hidden">
                       
                    </div>
                  )}
                  <h3 className="font-bold text-lg leading-snug group-hover:text-[#B80000] mb-2">
                    {story.title}
                  </h3>
                  <p className="text-sm text-[#545658] leading-relaxed mb-3">
                    {story.summary}
                  </p>
                  <TimeStamp time={story.time} category={story.category} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
 
   export default  Banner
