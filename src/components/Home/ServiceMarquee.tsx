"use client";

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  "Adaptive marketplaces",
  "Complex ERP solutions",
  "Interface & experience",
  "Flagship SaaS products",
  "Software solutions",
];

const ServiceMarquee = () => {
  return (
    <section className="w-full bg-[#0a0a0a] py-6 overflow-hidden border-y border-gray-800">
      <div className="flex whitespace-nowrap animate-marquee  items-center" >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {services.map((service, index) => (
              <div key={index} className="flex items-center group cursor-pointer">
                <div className="mx-8">
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="text-white opacity-80"
                  >
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
                  </svg>
                </div>

                <div className="flex items-center bg-transparent border border-gray-700 rounded-full px-8 py-4 transition-all duration-300 group-hover:bg-white group-hover:border-white">
                  <span className="text-white text-2xl font-bold tracking-tight mr-4 group-hover:text-black">
                    {service}
                  </span>
                  <div className="bg-white/10 p-2 rounded-full group-hover:bg-black/10">
                    <ArrowUpRight className="text-white group-hover:text-black" size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceMarquee;