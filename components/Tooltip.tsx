
import React, { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactElement; // Expect a single child element (e.g., an icon)
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const Tooltip: React.FC<TooltipProps> = ({ text, children, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);

  // Tailwind classes for different positions
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses = {
    top: 'left-1/2 -translate-x-1/2 bottom-[-4px] border-l-transparent border-r-transparent border-t-slate-700',
    bottom: 'left-1/2 -translate-x-1/2 top-[-4px] border-l-transparent border-r-transparent border-b-slate-700',
    left: 'top-1/2 -translate-y-1/2 right-[-4px] border-t-transparent border-b-transparent border-l-slate-700',
    right: 'top-1/2 -translate-y-1/2 left-[-4px] border-t-transparent border-b-transparent border-r-slate-700',
  }

  return (
    <div 
        className="relative inline-flex items-center" 
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)} // For accessibility with keyboard navigation
        onBlur={() => setIsVisible(false)}  // For accessibility
        tabIndex={0} // Make it focusable
        role="tooltip"
        aria-describedby={isVisible ? 'tooltip-content' : undefined}
    >
      {children}
      {isVisible && (
        <div
          id="tooltip-content"
          className={`absolute ${positionClasses[position]} w-max max-w-xs p-2 text-xs text-white bg-slate-700 rounded-md shadow-lg z-10 transition-opacity duration-150 ease-in-out opacity-100`}
        >
          {text}
          <div className={`absolute w-0 h-0 border-[4px] ${arrowClasses[position]}`}></div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;