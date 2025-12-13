import React, { useEffect } from 'react';
const SECTION_IDS = ['about', 'projects', 'departments', 'members', 'partners', 'contact'];
export default function ScrollAnimator(): null {
  useEffect(() => {
    if (!document.getElementById('sdg-scroll-anim-styles')) {
      const style = document.createElement('style');
      style.id = 'sdg-scroll-anim-styles';
      style.innerHTML = `
        html { scroll-behavior: smooth; }
        .sdg-animate { transition: transform 520ms cubic-bezier(.22,.9,.25,1), opacity 520ms ease; opacity: 0; transform: translateY(28px); }
        .sdg-in-view { opacity: 1; transform: translateY(0); }
      `;
      document.head.appendChild(style);
    }

    const elements: Element[] = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean) as Element[];
   elements.forEach((el) => el.classList.add('sdg-animate'));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('sdg-in-view');
          } else {
            el.classList.remove('sdg-in-view');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);

  return null;
}