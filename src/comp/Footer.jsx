import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  
  
  const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="min-h-screen flex flex-col font-sans text-[#202224]">
      
      
      <div className="flex-grow bg-gray-50 p-10 text-center text-gray-400">
        
      </div>

     
      <footer className="bg-white border-t border-gray-200 px-4 py-8 md:px-12 lg:px-16 text-base">
        

        <div className="mb-6">
          <Link to="/" className="flex items-center gap-1 w-fit">
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-sm">B</div>
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-sm">B</div>
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-sm">C</div>
          </Link>
        </div>

        
        <div className="mb-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-gray-900 text-base">
            {['Home', 'News', 'Sport', 'Business', 'Innovation', 'Culture', 'Arts', 'Travel', 'Earth', 'Audio', 'Video', 'Live', 'Weather', 'BBC Shop', 'BritBox'].map((item) => (
              <li key={item}>
                <Link to={`/${slugify(item)}`} className="hover:underline">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        
        <div className="mb-8">
          <button className="flex items-center justify-between gap-3 bg-gray-100 hover:bg-gray-200 px-4 py-2 font-bold text-sm text-gray-900 transition-colors">
            BBC in other languages
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        <hr className="border-gray-300 mb-6" />

        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <span className="font-bold text-gray-900 text-lg">Follow BBC on:</span>
          <div className="flex items-center gap-6 text-black">
            

            <a href="#" className="hover:opacity-70">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>

    
            <a href="#" className="hover:opacity-70">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 2.848-6.463 6.688-6.463 2.155 0 4.012.162 4.012.162v4.043h-2.551c-2.181 0-2.533.864-2.533 2.261v1.577h4.943l-1.009 3.667h-3.934v7.98h-5.616z"/></svg>
            </a>

            
            <a href="#" className="hover:opacity-70">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>

            
            <a href="#" className="hover:opacity-70">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.14c0 3.48-2.55 6.43-5.97 6.87-3.41.43-6.66-1.8-7.76-5.06-1.1-3.26.54-6.84 3.7-8.03.18-.07.37-.13.56-.18V12c-.73.23-1.39.64-1.9 1.22-1.2 1.35-1.15 3.51.12 4.8 1.28 1.28 3.44 1.22 4.79-.12.63-.63.98-1.5.98-2.39V.02z"/></svg>
            </a>

            
            <a href="#" className="hover:opacity-70">
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
            </a>

            
            <a href="#" className="hover:opacity-70">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>

          </div>
        </div>

        
        <div className="mb-4">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700">
            {['Terms of Use', 'Subscription Terms', 'About the BBC', 'Privacy Policy', 'Cookies', 'Accessibility Help', 'Contact the BBC', 'Advertise with us', 'Do not share or sell my info', 'BBC.com Help & FAQs', 'Content Index'].map((item) => (
              <li key={item}>
                <Link to={`/${slugify(item)}`} className="hover:underline whitespace-nowrap">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        
        <div className="text-sm text-gray-700 mt-6">
          <p>
            Copyright 2025 BBC. All rights reserved. The BBC is not responsible for the content of external sites. 
            <Link to="/external-linking" className="font-bold hover:underline ml-1">
              Read about our approach to external linking.
            </Link>
          </p>
        </div>

      </footer>
    </div>
  );
}

export default Footer;