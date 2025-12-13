import React from 'react';
import { Member } from '../types';

const members: Member[] = [
  {
    initials: "BR",
    name: "Mihoubi Brahim",
    role: "President • M1 ISE",
    description: "Master’s level student in Information Systems Engineering. He is a Flutter developer with strong experience in mobile and web frontend development, working with TypeScript and Linux environments. He also has solid UI and design skills. As President of SDG, he leads with technical vision and a strong passion for software development..",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop"
  },
  {
    initials: "AB",
    name: "Achraf Bara",
    role: "Vice President • 4th year MDCN",
    description: "4th-year medical student serving as Vice President. He also works as a marketer, contributing strategic communication and outreach skills alongside his academic background in medicine.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  {
    initials: "HS",
    name: "Hana Soualah",
    role: "General Secretary • M1 CS",
    description: "Hana Soualah is a Master’s level student in Cyber Security. She serves as the General Secretary of SDG and is a web developer, combining organizational leadership with strong technical skills in web technologies.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  {
    initials: "AM",
    name: "Aymen Merad",
    role: "Development Leader • M2 DEWT",
    description: "Master’s level student in Data Engineering and Web Technologies. He is a full-stack web developer with a strong focus on backend development using Django, and he leads the development team, driving architecture, implementation, and technical direction.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
  },
  {
    initials: "GS",
    name: "Ghaithe Sofiane",
    role: "Design Leader • M2 DSR",
    description: "Master’s level student in Distributed Systems and Networks. He leads the design team as a UI/UX designer and also works as a Flutter mobile developer, bridging strong visual design with solid mobile application development.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
  },
  {
    initials: "NM",
    name: "NourElhouda Mokhtari",
    role: "Media Leader • M2 DEWT",
    description: "Master’s level student in Data Engineering and Web Technologies. She serves as the Media Lead, with experience in content creation and social media management, driving the company’s digital presence and communication strategy.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
  },
  {
    initials: "RG",
    name: "Rayhana Ghabech",
    role: "Organization Leader • L2 Math",
    description: "Second-year undergraduate student in Mathematics. She leads the organization team, bringing strong leadership and organizational skills that ensure effective coordination and smooth execution of activities.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop"
  },
  {
    initials: "AC",
    name: "Akram Chenani",
    role: "Development Team Sub-Leader • L3 IS",
    description: "Bachelor’s student with a strong background in C++. He serves as Sub-Leader of the development team and mentors new members in algorithms, contributing to both technical excellence and team growth.",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop"
  },
  {
    initials: "IH",
    name: "Ishak Hachani",
    role: "Design Team Sub-Leader • ING2 CS", 
    description: "second-year student in Computer Science Engineering. He is a skilled designer and serves as Sub-Leader of the design team, contributing creative direction and visual consistency across projects.",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop"
  },
  {
    initials: "NG",
    name: "Nidhal Guenich",
    role: "Media Team Sub-Leader • M1 ECH",   
    description: "Master’s level student in Environmental Chemistry. He specializes in scriptwriting for media content, has strong photography skills, and serves as Sub-Leader of the media team, supporting creative direction and content production.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop"
  },
  {
    initials: "AB",
    name: "Bouzid Abderahman",
    role: "Member • M1 CS",
    description: "Master’s level student in Cyber Security. He is a content creator with a strong interest in filmmaking, excelling in photography and video editing, and contributes as an active member of the media team.",
    image: "https://images.unsplash.com/photo-1522075469751-3a3694c2dd77?w=400&h=400&fit=crop"
  },
  {
    initials: "IA",
    name: "Ilyes Anguk",
    role: "Member • M1 ECH",
    description: "Master’s level student in Environmental Chemistry. He is a skilled video editor with strong experience using Adobe Premiere Pro, and a capable photographer, contributing actively as a member of the media team.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop"
  },
];

export const Members: React.FC = () => {
  return (
    <section id="members" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">Our Members</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <MemberCard key={index} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MemberCard: React.FC<{ member: Member; index: number }> = ({ member, index }) => {
  const [imageError, setImageError] = React.useState(false);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center text-center hover:transform hover:scale-105 transition-all">
      <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-blue-50 shadow-sm relative group">
        {member.image && !imageError ? (
          <img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-2xl">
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
      <p className="text-gray-500 text-xs leading-relaxed">
        {member.description}
      </p>
    </div>
  );
};