"use client";

import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Founder",
    company: "PlayPro 360",
    text: "Flitz Interactive didn't just digitize our process; they understood the psychology of the player. PlayPro 360 isn't just a booking tool—it's the heartbeat of our local sports community.",
  },
  {
    name: "Director",
    company: "V&P HR Solutions",
    text: "Flitz Interactive transformed our vision into a robust reality. We didn't just want software; we wanted a solution that understood the nuances of Indian labor laws and corporate workflows.",
  },
  {
    name: "Director",
    company: "Asiapex Industries",
    text: "In our industry, precision is everything. Flitz Interactive gave us a system that matches the quality of our products. We now have total control over our production line.",
  },
  {
    name: "Product Manager",
    company: "DotContent",
    text: "Flitz Interactive built the tool we always wished existed. DotContent has transformed how our agency operates. We are no longer just posting; we are strategizing.",
  },
];

const TestimonialCard = ({ item }: { item: typeof testimonials[0] }) => (
  <div className="w-130 h-87 bg-white border border-gray-100 p-8 rounded-4xl shadow-sm flex flex-col justify-between mx-3">
    <div>
      <div className="flex text-black mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="text-gray-600 font-medium leading-relaxed mb-8">
        {item.text}
      </p>
    </div>
    <div className="w-full h-px border-t border-dashed bg-gray-600 mb-6 "></div>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12  bg-gray-100 rounded-full shrink-0" />
      <div className="text-left">
        <h4 className="font-bold text-black leading-none">{item.name}</h4>
        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
          {item.company}
        </p>
      </div>
    </div>
  </div>
);

const TestimonialSlider = () => {
  return (
    <section className="w-full bg-white py-24 overflow-hidden">
      <div className="max-w-360 mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">
          Trusted by Businesses That Value Quality
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto font-medium">
          Our clients appreciate our clarity, technical depth, and commitment to 
          delivering what we promise, without unnecessary complexity.
        </p>
      </div>

      {/* Row 1: Moves Left */}
      <div className="flex mb-6 animate-scroll-left">
        {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
          <TestimonialCard key={i} item={t} />
        ))}
      </div>
    </section>
  );
};

export default TestimonialSlider;