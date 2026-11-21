import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section className="h-screen w-full bg-[#0A0A0A] text-white flex flex-col justify-center items-center overflow-hidden select-none px-4 relative">
      {/* Background subtle ambient vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-white/[0.03] to-transparent pointer-events-none" />

      {/* Main Massive Full-Height Typography */}
      <div className="w-full h-full flex flex-col justify-center items-center text-center">
        <h1 className="w-full flex flex-col justify-center items-center font-black tracking-[-0.04em] uppercase leading-[0.82]">
          <span className="text-[17vw] sm:text-[18vw] md:text-[20vw] lg:text-[21vw] font-black tracking-tighter leading-[0.82] text-white block">
            PRIYANSH
          </span>
          <span className="text-[17vw] sm:text-[18vw] md:text-[20vw] lg:text-[21vw] font-black tracking-tighter leading-[0.82] text-white/90 block">
            NIHALANI
          </span>
        </h1>
      </div>
    </section>
  );
};
