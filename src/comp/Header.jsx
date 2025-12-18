
import React from 'react';
import { Menu, Search } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-white font-sans text-gray-900">
      
      
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          
          <div className="flex items-center gap-6">
            <button className="p-1 hover:bg-gray-100 rounded">
              <Menu className="w-6 h-6" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <Search className="w-5 h-5" />
            </button>
          </div>

          
          <div className="flex gap-[2px]">
             <div className="w-7 h-7 bg-black text-white font-bold text-lg flex items-center justify-center">B</div>
             <div className="w-7 h-7 bg-black text-white font-bold text-lg flex items-center justify-center">B</div>
             <div className="w-7 h-7 bg-black text-white font-bold text-lg flex items-center justify-center">C</div>
          </div>

          
          <div className="flex items-center gap-6 font-bold text-sm">
            <button className="bg-black text-white px-5 py-2 hover:bg-gray-800 transition">
              Register
            </button>
            <button className="hover:underline">
              Sign In
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
           <nav className="flex justify-center items-center gap-6 overflow-x-auto no-scrollbar">
             {["Home", "News", "Sport", "Business", "Innovation", "Culture", "Arts", "Travel", "Earth", "Audio", "Video", "Live"].map((item) => (
               <a 
                 key={item} 
                 href="#" 
                 className={`py-3 text-sm font-bold border-b-4 border-transparent hover:border-black whitespace-nowrap
                   ${item === 'News' ? '!border-[#B80000]' : ''}`} 
               >
                 {item}
               </a>
             ))}
           </nav>
        </div>
      </div>

      
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2.5">
          <nav className="flex justify-center gap-4 text-xs text-gray-700 font-medium">
             {["Israel-Gaza War", "War in Ukraine", "US & Canada", "UK", "Africa", "Asia", "Australia", "Europe", "Latin America", "Middle East", "In Pictures", "BBC InDepth", "BBC Verify"].map((item) => (
               <a key={item} href="#" className="hover:text-black hover:underline whitespace-nowrap">{item}</a>
             ))}
          </nav>
        </div>
      </div>

    </div>
  );
};

export default Header