"use client";

import React from 'react';

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 md:space-y-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-[#1A1A1A] tracking-tight leading-tight">
          We are Flitz Interactive
        </h2>

        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed font-medium">
          Flitz Interactive is driven by a mission to empower businesses through 
          technology, enabling us to achieve greater efficiency and productivity. The 
          company is committed to delivering high-quality solutions that address the 
          evolving needs of our clients.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;