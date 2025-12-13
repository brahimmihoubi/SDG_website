import React from 'react';
import Navbar from './Navbar';
import { Hero } from './Hero';
import { About } from './About';
import { Projects } from './Projects';
import { Partners } from './Partners';
import { Departments } from './Departments';
import { Members } from './Members';
import { Contact } from './Contact';
import ScrollAnimator from './ScrollAnimator';

export default function LandingPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <ScrollAnimator />
      <Hero />
      <About />
      <Projects />
      <Partners />
      <Departments />
      <Members />
      <Contact />
      
      <footer className="bg-[#050A18] text-white py-8 text-center border-t border-gray-800">
      </footer>
    </div>
  );
}
