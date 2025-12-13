import React from 'react';
import { Department } from '../types';
import { Users, Code, Palette, Camera, CalendarCheck, Trophy } from 'lucide-react';

const departments: Department[] = [
  {
    title: "Administration Team",
    description: "Managing SDG operations, ensuring smooth workflow, and coordinating between all departments.",
    icon: <Users className="w-12 h-12 text-blue-600" />
  },
  {
    title: "Development Team",
    description: "Building innovative software solutions, from web and mobile apps to backend systems.",
    icon: <Code className="w-12 h-12 text-blue-600" />
  },
  {
    title: "Design Team",
    description: "Crafting visually stunning interfaces and user experiences that captivate and engage.",
    icon: <Palette className="w-12 h-12 text-blue-600" />
  },
  {
    title: "Media Team",
    description: "Boosting our digital presence through creative content, photography, and social media management.",
    icon: <Camera className="w-12 h-12 text-blue-600" />
  },
  {
      title: "Organization Team",
      description: "Planning and executing successful events, workshops, and hackathons with precision.",
      icon: <CalendarCheck className="w-12 h-12 text-blue-600" />
  },
  {
    title: "Competitive Team",
    description: "Training for coding competitions and solving complex algorithmic challenges.",
    icon: <Trophy className="w-12 h-12 text-blue-600" />
  }
];

export const Departments: React.FC = () => {
  return (
    <section id="departments" className="py-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Our Departments</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="mb-6 bg-blue-50 p-4 rounded-full">
                {dept.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-700 mb-3">{dept.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {dept.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};