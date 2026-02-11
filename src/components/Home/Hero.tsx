import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="w-full bg-white px-6 md:px-12 py-8 md:py-12 mb-16 overflow-hidden font-['Satoshi']">
      <div className="max-w-330 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div className="flex flex-col space-y-8">
          <div className="inline-block">
            <span className="bg-[#F3F4F6] text-black px-4 py-1.5 text-sm font-stretch-100% rounded-sm font-sans">
              Fast . Reliable . Future Ready
            </span>
          </div>

          <h1 className="text-[56px] font-semibold text-[#1a1a1a] leading-[120%] tracking-[-1.2px] mb-4 font-sans">
            Your trusted agency partner for all type of software solutions
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-xl font-medium font-sans">
            We enable intelligent digital solutions through AI-powered platforms,
            Flagship SaaS products, scalable & adaptive marketplaces, and
            seamless omnichannel experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 md:gap-8 pt-4">
            <Link
              href="/Contact"
              className="bg-[#1a1a1a] text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans w-full sm:w-auto text-center">
              Get Started
            </Link>

            <button className="flex items-center gap-3 sm:gap-4 group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-black transition-colors">
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-black ml-1" />
              </div>
              <span className="font-black text-base sm:text-lg text-gray-800 font-sans">Watch Video</span>
            </button>
          </div>
        </div>

        <div className="relative w-full aspect-square md:aspect-auto md:h-162.5">
          <div className="absolute inset-0 rounded-tl-[120px] rounded-br-[120px] rounded-tr-[30px] rounded-bl-[30px] overflow-hidden shadow-2xl bg-white">
            <Image
              src="https://framerusercontent.com/images/HE5wIXJLeuWyTwWwNlabxH6ZV9c.png"
              alt="Professional Software Solutions"
              fill
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;