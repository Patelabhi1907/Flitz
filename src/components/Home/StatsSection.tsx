"use client";

import React from 'react';
import Image from 'next/image';
import { FileText, Briefcase, Trophy, Users, Phone } from 'lucide-react';
import Link from 'next/link';

const StatsSection = () => {
  const stats = [
    {
      icon: <FileText className="w-8 h-8 text-gray-400" />,
      number: "513+",
      title: "Projects - On time, Every time",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-gray-400" />,
      number: "7+",
      title: "Experience you can count on",
    },
    {
      icon: <Trophy className="w-8 h-8 text-gray-400" />,
      number: "36+",
      title: "Startups backed by our Tech",
    },
    {
      icon: <Users className="w-8 h-8 text-gray-400" />,
      number: "162+",
      title: "Organizations that trust our solutions",
    },
  ];

  return (
    <>
      <section className="w-full bg-white py-10 sm:py-12 md:py-14 lg:py-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">

          <div className="relative group">
            <div className="rounded-tl-[60px] sm:rounded-tl-[80px] md:rounded-tl-[100px] rounded-br-[60px] sm:rounded-br-[80px] md:rounded-br-[100px] rounded-tr-[15px] sm:rounded-tr-[20px] rounded-bl-[15px] sm:rounded-bl-[20px] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <Image
                src="https://theme.madsparrow.me/mokko/wp-content/uploads/2024/03/The-Modern-Professional.jpg"
                alt="Our Team"
                width={600}
                height={750}
                className="w-full h-full object-cover aspect-4/5"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-6 sm:space-y-8 md:space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-4 sm:p-6 md:p-8 border border-gray-100 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition-all bg-white"
                >
                  <div className="mb-3 sm:mb-4">{stat.icon}</div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-black mb-2">{stat.number}</h3>
                  <p className="text-sm sm:text-base text-gray-500 font-medium leading-tight">{stat.title}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 md:gap-8 pt-4">
              <Link
                href="/about"
                className="bg-[#1a1a1a] text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans w-full sm:w-auto text-center">
                More About Us
              </Link>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="bg-gray-50 p-2.5 sm:p-3 rounded-lg sm:rounded-xl border border-gray-100">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest">Get Free Quote</span>
                  <span className="text-base sm:text-lg font-black text-black">+91 98268 35263</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StatsSection;