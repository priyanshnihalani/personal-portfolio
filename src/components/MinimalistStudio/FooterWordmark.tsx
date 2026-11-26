import React from 'react';

export const FooterWordmark: React.FC = () => {
  return (
    <div className="w-full select-none pt-4 pb-2">
      <svg
        viewBox="0 0 1920 220"
        className="w-full h-auto text-neutral-900 dark:text-white transition-colors duration-300 pointer-events-none"
        fill="currentColor"
        aria-label="Priyansh Nihalani"
      >
        <text
          x="50%"
          y="72%"
          textAnchor="middle"
          className="font-black uppercase tracking-tighter"
          style={{
            fontFamily: "Inter, 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 900,
            fontSize: '172px',
            letterSpacing: '-0.04em',
          }}
        >
          Priyansh Nihalani
        </text>
      </svg>
    </div>
  );
};
