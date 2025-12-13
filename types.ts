import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Department {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Member {
  id: string;
  name: string;
  role: string;
  description: string;
  initials: string;
  image?: string;
}

export interface Partner {
  name: string;
  logo: string; // URL or placeholder text
}