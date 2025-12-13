import React from 'react';
import { Link } from 'react-router-dom';
export const Hero: React.FC = () => {
  return (
    <div
      className="relative bg-[#050A18] text-white overflow-visible min-h-screen flex flex-col pt-20 md:pt-28"
      id="home"
    >
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-700 via-[#050A18] to-black"></div>
        <div className="absolute top-1/4 left-0 w-full h-96 border-t-[1px] border-blue-500/20 transform -skew-y-12"></div>
        <div className="absolute top-1/3 left-0 w-full h-96 border-t-[1px] border-blue-500/20 transform -skew-y-12 translate-y-4"></div>
        <div className="absolute top-1/2 left-0 w-full h-96 border-t-[1px] border-blue-500/20 transform -skew-y-12 translate-y-8"></div>
        <div className="absolute top-1/2 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full"></div>
      </div>
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-10 md:mt-0">
        <div className="mb-8 animate-fade-in-up">
          <div className="bg-white p-4 rounded-full w-36 h-36 md:w-44 md:h-44 mx-auto flex items-center justify-center mb-6 backdrop-blur-sm border border-white/10 overflow-hidden">
            <img src="/SDG.png" alt="SDG logo" className="w-28 h-28 md:w-36 md:h-36 object-contain" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Shaping Innovation in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Computer Science</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#about" className="bg-white text-blue-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block">
              Discover more
            </a>
            <Link to="/register" className="bg-transparent border border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors inline-block">
              Join Us
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center border-t border-b border-white/10 py-8 w-full">
          <div>
            <div className="text-2xl font-bold">60+</div>
            <div className="text-gray-400 text-sm">members</div>
          </div>
          <div>
            <div className="text-2xl font-bold">15</div>
            <div className="text-gray-400 text-sm">projects</div>
          </div>
          <div>
            <div className="text-2xl font-bold">20+</div>
            <div className="text-gray-400 text-sm">events</div>
          </div>
          <div>
            <div className="text-2xl font-bold">8</div>
            <div className="text-gray-400 text-sm">years of Excellence</div>
          </div>
        </div>
      </main>
    </div>
  );
};