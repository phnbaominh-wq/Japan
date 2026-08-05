import React from 'react';

export const FujiBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Soft Japanese Dawn Atmosphere Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF0F5]/50 via-[#FAF7F2] to-[#F5EBE1]/40" />

      {/* Subtle Rising Sun Glow */}
      <div 
        className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-rose-200/25 blur-3xl"
        aria-hidden="true" 
      />
      <div 
        className="absolute top-12 right-1/3 w-36 h-36 rounded-full bg-[#E11D48]/5 border border-rose-200/40"
        aria-hidden="true"
      />

      {/* Mount Fuji Minimalist SVG Silhouette in Background */}
      <svg
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-64 md:h-80 opacity-[0.22] text-[#4A3B32]"
        viewBox="0 0 1200 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Distant mountains */}
        <path
          d="M0 400 L200 320 L380 360 L500 310 L700 350 L950 290 L1200 400 Z"
          fill="currentColor"
          fillOpacity="0.3"
        />

        {/* Mount Fuji Base */}
        <path
          d="M260 400 C 440 370, 520 180, 570 110 L 630 110 C 680 180, 760 370, 940 400 Z"
          fill="currentColor"
          fillOpacity="0.7"
        />

        {/* Mount Fuji Snowcap */}
        <path
          d="M570 110 L630 110 C645 132 655 160 670 180 C655 175 640 190 630 178 C620 192 605 172 595 185 C585 170 575 180 565 170 C560 150 565 130 570 110 Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />

        {/* Soft Mist Layer along bottom */}
        <rect x="0" y="360" width="1200" height="40" fill="url(#mistGradient)" />

        <defs>
          <linearGradient id="mistGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0" />
            <stop offset="100%" stopColor="#FAF7F2" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Decorative Traditional Japanese Cloud Swirls */}
      <svg
        className="absolute top-16 left-6 md:left-16 w-32 h-16 opacity-20 text-rose-800"
        viewBox="0 0 100 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M10,35 C10,25 25,20 35,28 C40,15 65,15 70,28 C80,20 90,25 90,35 C90,42 80,45 70,45 L20,45 C12,45 10,40 10,35 Z" />
      </svg>
      <svg
        className="absolute top-28 right-8 md:right-24 w-40 h-20 opacity-15 text-rose-800"
        viewBox="0 0 100 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M10,35 C10,25 25,20 35,28 C40,15 65,15 70,28 C80,20 90,25 90,35 C90,42 80,45 70,45 L20,45 C12,45 10,40 10,35 Z" />
      </svg>
    </div>
  );
};
