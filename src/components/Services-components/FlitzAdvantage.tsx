"use client";

import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const FlitzAdvantage = () => {
  const advantages = [
    {
      title: "Agile Velocity",
      description: "We ship code, not excuses. Our sprint-based workflow ensures rapid iteration and faster time-to-market."
    },
    {
      title: "Precision Engineering",
      description: "No cookie-cutters here. Every line of code is written with your specific business goals and security requirements in mind."
    }
  ];

  return (
    <section className="w-full bg-[#1A1A1A] overflow-hidden">
      <div className="flex flex-col lg:flex-row items-stretch">
        
        {/* Left Column: Image */}
        <div className="lg:w-1/2 bg-white flex items-center justify-center">
          <div className="relative w-full h-full min-h-100 md:min-h-125">
            <Image 
              src="https://cdn.prod.website-files.com/6877e02f5387b6bdd6d338ec/68af526b9b09c1f0d5201fb8_Benefit%20Image.jpg" 
              alt="Team collaborating on laptop" 
              width={600}
              height={500}
              className="w-full h-full object-cover rounded-sm"
            />
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="lg:w-1/2 flex flex-col justify-center p-10 md:p-20 lg:p-32 space-y-12">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-[1000] text-white tracking-tight">
              The Flitz Advantage
            </h2>
            <p className="text-gray-400 font-bold text-lg">
              Why leading brands trust us with their codebases.
            </p>
          </div>

          <div className="space-y-12">
            {advantages.map((item, index) => (
              <div key={index} className="space-y-4 relative">
                {/* Dashed Separator Line above items */}
                <div className="absolute -top-6 left-0 w-full border-t border-gray-800 border-dashed"></div>
                
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 font-medium leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FlitzAdvantage;