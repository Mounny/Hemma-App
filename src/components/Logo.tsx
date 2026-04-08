'use client';

import React from 'react';

export default function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className} drop-shadow-sm dark:drop-shadow-[0_0_8px_rgba(245,158,11,0.4)] transition-all duration-500`}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      
      {/* Abstract 'H' / Sweep Monogram */}
      <path 
        d="M25 20V80M75 20V80M25 50H75" 
        stroke="url(#logo-gradient)" 
        strokeWidth="12" 
        strokeLinecap="round" 
        className="opacity-20"
      />
      
      <path 
        d="M25 80C25 80 35 30 75 20" 
        stroke="url(#logo-gradient)" 
        strokeWidth="12" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      <circle cx="25" cy="80" r="6" fill="#2563EB" />
      <circle cx="75" cy="20" r="6" fill="#F59E0B" />
    </svg>
  );
}
