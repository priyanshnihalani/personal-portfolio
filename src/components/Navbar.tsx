import React from 'react';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const navItems = [
    { top: 'Featured', bottom: 'Projects', href: '#projects' },
    { top: 'Tech', bottom: 'Architecture', href: '#architecture' },
    { top: 'Career', bottom: 'Experience', href: '#career' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#FAFAFA]/80 backdrop-blur-md">
      <div className="max-w-[1440px] 3xl:max-w-[1720px] 4xl:max-w-[2040px] 5xl:max-w-[2320px] mx-auto px-5 sm:px-8 lg:px-14 3xl:px-20 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Left: Custom Monogram Mark PN + AI superscript */}
        <a
          href="#top"
          className="group inline-flex items-baseline gap-0.5 select-none focus:outline-none shrink-0"
          aria-label="Priyansh Nihalani — Home"
        >
          <span className="text-xl sm:text-2xl font-bold tracking-[-0.04em] text-[#141414] transition-opacity group-hover:opacity-75">
            PN
          </span>
          <sup className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-widest text-[#388E9C] -top-2.5 sm:-top-3 ml-0.5">
            AI
          </sup>
        </a>

        {/* Right: Minimalist Two-Line Stacked Navigation */}
        <nav className="flex items-center gap-3.5 xs:gap-5 sm:gap-10 lg:gap-14 3xl:gap-16" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex flex-col text-left leading-[1.2] transition-colors focus:outline-none"
            >
              <span className="text-[10px] sm:text-[11px] font-normal text-[#6B7280] group-hover:text-[#141414] transition-colors">
                {item.top}
              </span>
              <span className="text-[11.5px] sm:text-[13px] font-medium text-[#141414] group-hover:text-[#388E9C] transition-colors">
                {item.bottom}
              </span>
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenContact}
            className="group flex flex-col text-left leading-[1.2] transition-colors focus:outline-none cursor-pointer"
          >
            <span className="text-[10px] sm:text-[11px] font-normal text-[#6B7280] group-hover:text-[#141414] transition-colors">
              Get
            </span>
            <span className="text-[11.5px] sm:text-[13px] font-medium text-[#141414] group-hover:text-[#D97324] transition-colors">
              In Touch
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
