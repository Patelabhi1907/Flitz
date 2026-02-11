"use client";

import React from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { portfolioData } from '@/data/portfolio-content';

const PortfolioCaseStudy = () => {
  const params = useParams();
  const project = portfolioData[params.id as string] || portfolioData["playpro-360"];

  return (
    <main className="w-full bg-white text-[#1A1A1A] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl space-y-22">

        <header className="space-y-10">
          <h1 className="text-5xl md:text-8xl font-medium tracking-tight leading-none">{project.title}</h1>
          <p className="text-xl md:text-2xl text-gray-500 font-medium ">{project.tagline}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0  bg-[#f6f6f9] rounded-xl py-12">
            {[
              { label: "Client", value: project.client },
              { label: "Industry", value: project.industry },
              { label: "Duration", value: project.duration }
            ].map((item, i) => (
              <div key={i} className="px-12 border-r last:border-r-0 border-black text-center space-y-3">
                <span className="text-xl font-bold  text-black">{item.label}</span>
                <p className="font-bold text-[#494852] text-xl">{item.value}</p>
              </div>
            ))}
          </div>
        </header>

        <div className="relative w-full aspect-video rounded-[50px] overflow-hidden shadow-2xl">
          <Image src={project.mainImage} fill className="object-cover" alt={project.title} priority />
        </div>

        <section className="space-y-5 ">
          <h2 className="text-4xl md:text-5xl font-bold">The Challenge</h2>
          <div className="space-y-6 text-lg">
            <h3 className="text-2xl font-bold text-gray-800">{project.challenge.title}</h3>
            <p className="text-gray-500 font-medium leading-relaxed">{project.challenge.description}</p>
            <p className="pt-8 border-t border-gray-100 font-bold italic text-gray-800">
              The Mission: <span className="font-medium text-gray-500">{project.challenge.mission}</span>
            </p>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-4xl md:text-5xl font-bold">The Solution</h2>
          <div className="space-y-8 text-lg">
            <h3 className="text-2xl font-black text-gray-800">{project.solution.title}</h3>
            <p className="text-gray-500 font-medium leading-relaxed">{project.solution.description}</p>
            <div className="space-y-10 mt-12">
              {project.solution.pillars.map((pillar, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-black text-xl text-gray-900">{pillar.title}</h4>
                  <p className="text-gray-500 font-medium">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">
              The Results
            </h2>
            <h3 className="text-3xl font-bold text-[#1A1A1A]">
              Game, Set, Scale
            </h3>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-bold text-[#1A1A1A]">
              Metrics:
            </h4>
            <ul className="space-y-4 list-disc pl-5">
              {project.results.metrics.map((metric, i) => (
                <li key={i} className="text-xl font-medium text-gray-500 leading-relaxed">
                  {metric}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-5">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A]">
              The Tech Stack
            </h2>
            <h3 className="text-3xl font-bold text-[#1A1A1A]">
              Built for Speed & Scale
            </h3>
          </div>

          <div className="flex flex-col gap-2">
            {project.techStack.map((tech, i) => (
              <div key={i} className="space-y-">
                <h4 className="text-xl font-bold text-[#1A1A1A]">
                  {tech.label}:
                </h4>
                <p className="text-xl font-medium text-gray-500 leading-relaxed">
                  {tech.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="w-full space-y-9 ">
          <h2 className="text-4xl md:text-5xl font-bold  text-[#1A1A1A]">
            The Final Whistle
          </h2>

          <div className="relative pl-10 border-l-[6px] border-gray-100 py-2">
            <blockquote className="max-w-7xl text-xl md:text-2xl font-medium leading-relaxed text-gray-600">
              &quot;{project.testimonial.quote}&quot;
            </blockquote>
            <p className="mt-6 font-bold text-lg text-gray-800 tracking-tight">
              — {project.testimonial.author}
            </p>
          </div>
        </section>

      </div>
    </main>
  );
};

export default PortfolioCaseStudy;