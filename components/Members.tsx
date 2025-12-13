import React from 'react';
import { Link } from 'react-router-dom';
import { Member } from '../types';
import { members } from '../data/members';

export const Members: React.FC = () => {
  return (
    <section id="members" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">Our Members</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <Link key={index} to={`/member/${member.id}`} className="block">
              <MemberCard member={member} index={index} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const MemberCard: React.FC<{ member: Member; index: number }> = ({ member, index }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center text-center hover:transform hover:scale-105 transition-all h-full">
      <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-white shadow-lg relative group mx-auto">
        {member.image && !imageError ? (
          <img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-blue-600 font-bold text-3xl">
            {member.initials}
          </div>
        )}
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-1 flex items-center gap-2 flex-wrap justify-center">
        {member.name}
        {index === 0 && <span>⭐⭐⭐</span>}
        {index === 1 && <span>⭐⭐⭐</span>}
        {index === 2 && <span>⭐⭐⭐</span>}
        {index === 3 && <span>⭐⭐</span>}
        {index === 4 && <span>⭐⭐</span>}
        {index === 5 && <span>⭐⭐</span>}
        {index === 6 && <span>⭐⭐</span>}
        {index === 7 && <span>⭐</span>}
        {index === 8 && <span>⭐</span>}
        {index === 9 && <span>⭐</span>}
        {index === 10 && <span>⭐</span>}
        {index === 11 && <span>⭐</span>}
      </h3>
      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">
        {member.role}
      </p>
      <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
        {member.description}
      </p>
    </div>
  );
};