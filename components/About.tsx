import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Us</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-6">
            The Setif Developers Group (SDG) is a dynamic scientific club affiliated with the
            Faculty of Sciences at Ferhat Abbas Setif 1 University, dedicated to advancing knowledge
            and skills in computer science.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            SDG aims to empower students through a diverse range of activities and events that
            foster learning and innovation in the field of computer science.
          </p>
        </div>

        <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                 <img 
                    src="/ALL_TEAM.jpeg" 
                    alt="SDG Group Members" 
                    className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-blue-700/90 to-transparent flex items-end justify-center pb-6">
                     <div className="bg-white p-2 rounded-full">
                         <img src="/SDG.png" alt="SDG Logo" className="w-16 h-16 object-contain" />
                     </div>
                </div>
            </div>
            <div className="absolute -inset-4 bg-blue-100 rounded-2xl -z-10 transform rotate-2"></div>
        </div>
      </div>
    </section>
  );
};