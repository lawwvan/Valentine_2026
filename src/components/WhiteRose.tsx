import React from 'react';

// White Rose SVG Component
export function WhiteRose({ size = 60 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g opacity="0.6">
        {/* Outer petals */}
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#f5f5f5" transform="rotate(-45 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#f5f5f5" transform="rotate(45 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#f5f5f5" transform="rotate(0 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#f5f5f5" transform="rotate(90 50 45)" />
        
        {/* Inner petals */}
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#ffffff" transform="rotate(-30 50 45)" />
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#ffffff" transform="rotate(30 50 45)" />
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#ffffff" transform="rotate(90 50 45)" />
        
        {/* Center */}
        <circle cx="50" cy="45" r="8" fill="#fffef9" />
        <circle cx="50" cy="45" r="4" fill="#d4a5a5" opacity="0.3" />
        
        {/* Stem */}
        <line x1="50" y1="60" x2="50" y2="85" stroke="#a8c5a0" strokeWidth="2" strokeLinecap="round" />
        
        {/* Leaves */}
        <path d="M 50 70 Q 40 72 38 68 Q 40 70 50 70" fill="#a8c5a0" />
        <path d="M 50 75 Q 60 77 62 73 Q 60 75 50 75" fill="#a8c5a0" />
      </g>
    </svg>
  );
}

// White Rose Petal Component
export function WhiteRosePetal({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse 
        cx="12" 
        cy="12" 
        rx="8" 
        ry="12" 
        fill="#ffffff" 
        opacity="0.6"
      />
    </svg>
  );
}
