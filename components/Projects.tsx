import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Project Alpha",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget.",
    image: "https://picsum.photos/seed/abstract3d1/400/300"
  },
  {
    id: 2,
    title: "Beta Initiative",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget.",
    image: "https://picsum.photos/seed/abstract3d2/400/300"
  },
  {
    id: 3,
    title: "Gamma Event",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus semper habitant arcu eget. Et integer facilisi eget.",
    image: "https://picsum.photos/seed/abstract3d3/400/300"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Projects and events</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="group relative">
              <div className="mb-4">
                 <span className="text-gray-300 font-bold text-xl group-hover:text-[#000000] transition-colors">
                   {`0${index + 1}`}
                 </span>
              </div>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="rounded-lg overflow-hidden h-64 w-full shadow-lg transition-transform transform group-hover:-translate-y-2">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};