import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  // { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Partners', href: '#partners' },
  { label: 'Departments', href: '#departments' },
  { label: 'Members', href: '#members' },
  { label: 'Contact', href: '#contact' },
];

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const XIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Navbar(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const header = document.querySelector('header');
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const target = document.querySelector(href);
    if (target) {
      const targetY = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }
    setIsOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050A18]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-3 md:py-4 flex items-center justify-between h-16 md:h-20">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
        >
          <div className="bg-white rounded-full p-1 w-10 h-10 flex items-center justify-center overflow-hidden">
            <img src="/SDG.png" alt="SDG logo" className="w-8 h-8 object-contain" />
          </div>
          <span className="text-white text-lg font-semibold">Setif Developers Group</span>
        </a>

        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all"
          >
            Join Us
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden text-white"
          aria-label="Toggle menu"
          onClick={() => setIsOpen((s) => !s)}
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {
      isOpen && (
        <div className="md:hidden border-t border-gray-800 bg-[#050A18]">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-gray-300 hover:text-white"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/register"
              className="block mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
              onClick={() => setIsOpen(false)}
            >
              Join Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
