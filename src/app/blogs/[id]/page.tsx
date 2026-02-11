"use client";

import React from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { CalendarClock,Hourglass } from 'lucide-react';
import { blogContent } from '@/data/blog-content';

const BlogDetails = () => {
  const params = useParams();
  const blog = blogContent[params.id as string] || blogContent["delegated-leadership"];

  return (
    <main className="w-full bg-white text-[#1A1A1A] py-20 px-6 md:px-12 lg:px-24">
      <article className="mx-auto">

        <header className="space-y-8 mb-12">
          <h1 className="text-4xl md:text-6xl font-bold ">
            {blog.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed">
            {blog.subtitle}
          </p>
        </header>

        <div className="w-full rounded-[30px] overflow-hidden shadow-2xl mb-12">
          <Image
            src={blog.heroImage}
            width={1200}
            height={675}
            className="w-full h-auto"
            alt={blog.title}
            priority
          />
        </div>

        <div className="flex items-center justify-between border-y border-gray-200 py-6 mb-16">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10  rounded-full overflow-hidden flex items-center justify-center">
              <Image
                src="https://flitz-interactive.vercel.app/images/flitz_interactive.svg"
                fill
                className="object-contain p-2"
                alt="Flitz Interactive Logo"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold  text-[#1A1A1A]">
                Post By
              </span>
              <span className="font-bold text-sm text-[#1A1A1A]">
                {blog.author}
              </span>
            </div>
          </div>

          <div className="flex gap-6 text-xs font-bold text-black">
            <span className="flex items-center gap-2"><CalendarClock /> {blog.date}</span>
            <span className="flex items-center gap-2"><Hourglass /> {blog.readTime}</span>
          </div>
        </div>
    
       
        <div className="space-y-10">
          {blog.sections.map((section, i) => (
            <div key={i} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {section.heading}
              </h2>
              <p className="text-xl text-gray-500 font-medium leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

      </article>
    </main>
  );
};

export default BlogDetails;