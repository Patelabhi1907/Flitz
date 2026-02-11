"use client";

import React from 'react';
import { Search, PenTool, ShieldCheck, Rocket } from 'lucide-react';

const processSteps = [
  {
    id: "01",
    title: "Discovery & Strategy",
    description: "We start by understanding your vision, goals, and market landscape to build a robust roadmap.",
    icon: <Search className="w-8 h-8 text-gray-500" />
  },
  {
    id: "02",
    title: "Design & Development",
    description: "Our team crafts intuitive user experiences and writes clean, scalable code to bring the strategy to life.",
    icon: <PenTool className="w-8 h-8 text-gray-500" />
  },
  {
    id: "03",
    title: "Rigorous Testing",
    description: "We perform comprehensive quality assurance to ensure every feature is bug-free, secure, and performant.",
    icon: <ShieldCheck className="w-8 h-8 text-gray-500" />
  },
  {
    id: "04",
    title: "Launch & Support",
    description: "We manage the smooth deployment of your product and provide ongoing maintenance to ensure long-term success.",
    icon: <Rocket className="w-8 h-8 text-gray-500" />
  }
];

const WorkingProcess = () => {
  return (
    <section className="w-full bg-[#F9FAFB] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        <div className="lg:sticky lg:top-32 h-fit space-y-8">
          <h2 className="text-5xl md:text-6xl font-black text-[#1A1A1A] leading-[1.1] tracking-tight">
            Explore Our 4 Step Working Process
          </h2>
          <button className="bg-[#111111] text-white px-6 py-3 sm:px-8 sm:py-3.5 md:px-10 md:py-4 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans">
            Start Projects
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {processSteps.map((step) => (
            <div key={step.id} className="bg-white p-10 rounded-4xl border border-gray-100 shadow-sm flex items-start justify-between group hover:shadow-md transition-shadow" >
              <div className="space-y-4">
                <div className="p-3 bg-gray-50 rounded-2xl inline-block group-hover:bg-orange-50 transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-3xl font-black text-[#1A1A1A]">
                  {step.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </div>

              <span className="text-5xl md:text-6xl font-black text-gray-100 group-hover:text-gray-200 transition-colors">
                {step.id}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkingProcess;