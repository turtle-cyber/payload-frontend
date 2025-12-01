import React from 'react';
import Radar from './Radar';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16">
      {/* Radar Section */}
      <div className="relative z-10 mb-12">
        <Radar />
      </div>

      {/* Hero Title and Supporting Text */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-white">From Detection to</span>
          <br />
          <span className="text-white">Exploitation — Instantly.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 font-light">
          Precision scanning with automated exploit modeling for red-team operations.
        </p>
      </div>
    </section>
  );
};

export default Hero;
