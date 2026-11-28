import React from 'react';

const Logo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M 75 12.6 
         A 45 45 0 1 0 87.4 75 
         L 66.6 75 
         A 30 30 0 1 1 75 33.4 
         Z" 
      className="fill-slate-900 dark:fill-white transition-colors" 
    />
    <path 
      d="M 40 25 
         L 65 85 
         L 90 25 
         L 82 25 
         L 68 58.6 
         L 54 25 
         Z" 
      className="fill-green-600 dark:fill-emerald-500 transition-colors" 
    />
  </svg>
);

export default Logo;
