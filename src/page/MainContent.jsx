import React from 'react'

const MainContent = () => {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 font-sans">
      
      
      <div className="flex justify-end mb-1">
        <span className="text-[10px] text-gray-500 uppercase tracking-wide">Advertisement</span>
      </div>

    
      <div className="border border-gray-300 bg-white flex flex-col md:flex-row h-auto md:h-[300px]">
        
        
        <div className="md:w-1/2 relative h-64 md:h-full">
          <img 
            src="https://tse3.mm.bing.net/th/id/OIP.LJuUFMOTNUGS--Bmo-1y-gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" 
            alt="Cyril Ramaphosa" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute bottom-3 left-3 flex">
             <div className="bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#B80000]">BBC NEWS</div>
             <div className="bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white border-l border-white/30">| AFRICA</div>
          </div>
        </div>

        
        <div className="md:w-1/2 p-6 md:p-8 relative flex flex-col justify-center">
          
          
          <span className="absolute top-3 right-3 text-[10px] text-gray-400">by Taboola</span>

          <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4 hover:text-[#1e4c9a] cursor-pointer hover:underline">
            South Africa's Cyril Ramaphosa hits back after Donald Trump says US won't invite it for G20 summit
          </h1>
          
          <p className="text-gray-800 text-[15px] leading-relaxed">
            The US boycotted the G20 summit in Johannesburg over widely discredited claims of persecution of the white minority.
          </p>

        </div>

      </div>

    </main>
  );
};

export default MainContent
