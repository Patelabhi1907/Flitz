"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const articles = [
  {
    id: "delegated-leadership", 
    category: "Leadership",
    date: "January 28, 2026",
    title: "Delegated Leadership Boosts Team Engagement",
    description: "A common issue many are facing is a lack of engagement, where subordinates might question the purpose of their tasks or simply pass responsibilities along...",
    image: "https://flitz-interactive.vercel.app/images/blogs/delegated.jpeg",
  },
  {
    id: "c-programming-resurgence",
    category: "Programming",
    date: "January 25, 2026",
    title: "C Programming Resurges in TIOBE Index, Performance...",
    description: "The January 2026 TIOBE Index dropped, and it shows a surprising shift in what we are coding with - The C language has seen a massive resurgence...",
    image: "https://flitz-interactive.vercel.app/images/blogs/c-programming.jpeg",
  },
  {
    id: "intent-verification", 
    category: "AI & Security",
    date: "January 20, 2026",
    title: "Intent Verification: The Digital Notary for Human Intent",
    description: "In a world of deepfakes and autonomous agents, we are facing a new crisis: The Intent Verifier Dilemma. For the last 20 years, security was about Authentication...",
    image: "https://flitz-interactive.vercel.app/images/blogs/HumanIntent.jpeg",
  },
];

const RecentArticles = () => {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <h2 className="text-5xl font-bold text-[#1A1A1A] tracking-tight">
            Read Our Recent Articles
          </h2>
          <Link href="/blog" className="bg-[#111111] text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans">
            Browse All Articles
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article, index) => (
            <Link key={index} href={`/blogs/${article.id}`} className="flex flex-col group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl aspect-4/3 mb-6">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="bg-gray-50 rounded-2xl p-10 grow transition-colors group-hover:bg-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-white text-black px-3 py-1 font-medium rounded-lg text-xs uppercase tracking-wide">
                    {article.category}
                  </span>
                  <span className="text-[#494852] text-xs font-semibold uppercase">
                    {article.date}
                  </span>
                </div>

                <div className="border-t border-dashed border-gray-300 pt-6">
                  <h3 className="text-xl font-black text-[#1A1A1A] mb-4 leading-tight group-hover:text-orange-500 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed line-clamp-3">
                    {article.description}
                  </p>
                </div>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RecentArticles;