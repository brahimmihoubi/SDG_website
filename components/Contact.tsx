import React from 'react';
import { Phone, Mail, MapPin, Twitter, Instagram, Disc as Discord, Facebook, Linkedin, Github } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white mb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Contact Us</h2>
        
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          {/* Left Side - Blue Info Panel */}
          <div className="bg-blue-700 text-white p-10 md:w-2/5 flex flex-col justify-between relative overflow-hidden">
             {/* Decorative circles */}
             <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/30 rounded-full translate-x-10 translate-y-10"></div>
             <div className="absolute bottom-10 right-10 w-20 h-20 bg-blue-500/20 rounded-full"></div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <p className="text-blue-200 mb-10">Say something to start a live chat!</p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-5 h-5" />
                  <span>+213670242636</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-5 h-5" />
                  <span>algeria.data@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-5 h-5" />
                  <span>Sciences Faculty, University Farhat Abbas Setif 1</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 mt-10 md:mt-0 relative z-10">
              <a href="https://www.linkedin.com/company/setif-developers-group-sdg/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/setif_developers_group/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <Instagram className="w-4 h-4" />
              </a>
               <a href="https://www.facebook.com/SetifDevelopersGroup" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://github.com/setif-developers-group" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-10 md:w-3/5 bg-white">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <label className="text-gray-500 text-sm mb-1">First Name</label>
                  <input type="text" className="border-b border-gray-300 py-2 focus:outline-none focus:border-blue-700 transition-colors" placeholder="First Name" />
                </div>
                <div className="flex flex-col">
                   <label className="text-gray-500 text-sm mb-1">Last Name</label>
                   <input type="text" className="border-b border-gray-300 py-2 focus:outline-none focus:border-blue-700 transition-colors" placeholder="Last Name" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                   <label className="text-gray-500 text-sm mb-1">Email</label>
                   <input type="email" className="border-b border-gray-300 py-2 focus:outline-none focus:border-blue-700 transition-colors" placeholder="newmember@gmail.com" />
                </div>
                <div className="flex flex-col">
                   <label className="text-gray-500 text-sm mb-1">Phone Number</label>
                   <input type="tel" className="border-b border-gray-300 py-2 focus:outline-none focus:border-blue-700 transition-colors" placeholder="+213555555555" />
                </div>
              </div>

              <div>
                <label className="text-black font-semibold block mb-4">Select Subject?</label>
                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="subject" className="accent-blue-700 w-4 h-4" defaultChecked />
                    <span className="text-sm text-gray-700">General Inquiry</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="subject" className="accent-blue-700 w-4 h-4" />
                    <span className="text-sm text-gray-700">Events</span>
                  </label>
                   <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="subject" className="accent-blue-700 w-4 h-4" />
                    <span className="text-sm text-gray-700">Courses</span>
                  </label>
                   <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="subject" className="accent-blue-700 w-4 h-4" />
                    <span className="text-sm text-gray-700">Inscriptions</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-gray-500 text-sm mb-1">Message</label>
                <textarea 
                  className="border-b border-gray-300 py-2 focus:outline-none focus:border-blue-700 transition-colors resize-none" 
                  rows={3} 
                  placeholder="Write your message.."
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button type="button" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-lg transform transition hover:scale-105">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};