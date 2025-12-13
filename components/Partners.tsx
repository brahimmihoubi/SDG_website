import React from 'react';

export const Partners: React.FC = () => {
  return (
    <section id="partners" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Our Partners</h2>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
           {[
             { name: 'Algerie Telecom', image: '/ALGERIETELECOM.jpeg' },
             { name: 'Postman', image: '/POSTMAN.jpeg' },
             { name: 'Redjem Studio', image: '/REDJEMSTUDIO.jpeg' },
             { name: 'Logika Box', image: '/LOGIKABOX.jpeg' },
             { name: 'IntellectSoft', image: '/INTELLECTSOFT.jpeg' },
             { name: 'GDG Setif', image: '/GDGSETIF.jpeg' }
           ].map((partner, i) => (
             <div key={i} className="flex flex-col items-center justify-center gap-4">
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg transform transition hover:scale-110 cursor-pointer overflow-hidden border border-gray-100">
                  <img 
                    src={partner.image} 
                    alt={partner.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-semibold text-gray-700">{partner.name}</span>
             </div>
           ))}
        </div>

        <p className="text-gray-900 font-semibold text-lg max-w-xs mx-auto">
            Collaborating with industry leaders
        </p>
      </div>
    </section>
  );
};