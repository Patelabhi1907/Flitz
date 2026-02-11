"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: "playpro-360",
    title: "PlayPro 360",
    category: "Mobile App",
    date: "Feb 2026",
    description: "Building the digital infrastructure that connects modern athletes with world-class facilities in real-time.",
    image: "/images/po1.png",
  },
  {
    id: "vp-hrms",
    title: "V&P HRMS Solution",
    category: "Web Application",
    date: "Feb 2026",
    description: "A comprehensive HR ecosystem that digitizes the employee lifecycle—from the first interview to the final exit interview.",
    image: "/images/po2.png",
  },
  {
    id: "asiapex-erp",
    title: "Asiapex Core ERP",
    category: "ERP System",
    date: "Feb 2026",
    description: "Digitizing the Factory Floor. A bespoke Manufacturing ERP that unifies production, inventory, and global logistics.",
    image: "/images/po3.png",
  },
  {
    id: "grainz",
    title: "Grainz",
    category: "SaaS Platform",
    date: "Feb 2026",
    description: "The Operating System for Modern Kitchens. A dual-sided digital ecosystem connecting restaurants with suppliers.",
    image: "/images/po4.png",
  }
];

const PortfolioSection = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-[1000] text-[#1A1A1A] tracking-tight">
            We Sculpt Digital Dimensions
          </h2>
          <p className="text-gray-500 font-medium">Have a look at our selected works</p>
        </div>

        {/* 1. Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {projects.map((project, index) => (
            <Link 
              key={index} 
              href={`/portfolio/${project.id}`} 
              className="flex flex-col group"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative overflow-hidden rounded-[40px] bg-[#F8F9FB] aspect-16/10 mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
                
                {/* Floating "View Case Study" Button */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="bg-white text-black px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     View Case Study <ArrowUpRight size={18} />
                   </div>
                </div>

                <div className="absolute bottom-6 left-6">
                  <span className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {project.category} • {project.date}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="px-2 space-y-3">
                <h3 className="text-3xl font-[1000] text-[#1A1A1A] group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed line-clamp-2 text-lg">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* 2. Unified Footer Logic */}
        <div className="mt-24 text-center">
          {isHomePage ? (
            <Link
              href="/portfolio"
              className="bg-[#111111] text-white px-8 py-4 sm:px-10 sm:py-5 md:px-12 md:py-6 rounded-xl sm:rounded-2xl text-base sm:text-lg md:text-xl font-black hover:bg-black transition-all inline-flex items-center gap-2 sm:gap-3">
              Explore Portfolio <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
          ) : (
            <button className="bg-[#111111] text-white px-8 py-4 sm:px-10 sm:py-5 md:px-12 md:py-6 rounded-xl sm:rounded-2xl text-base sm:text-lg md:text-xl font-black hover:bg-black transition-all hover:scale-105">
              Download
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;