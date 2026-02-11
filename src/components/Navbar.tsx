"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/Services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "About Us", href: "/about" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact Us", href: "/Contact" },
  ];

  return (
    <nav className={`w-full bg-white sticky top-0 z-50 transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'border-b border-dashed border-gray-200'}`}>
      <div className="flex items-stretch h-16 sm:h-20 transition-all duration-300">

        <div className="w-40 sm:w-52 md:w-64 lg:w-72 shrink-0 flex items-center justify-center lg:border-r lg:border-dashed lg:border-gray-300 px-3 sm:px-4 md:px-6">
          <Link href="/" className="relative w-full h-8 sm:h-10 md:h-12">
            <Image
              src="https://flitz-interactive.vercel.app/images/flitz_interactive.svg"
              alt="Flitz Interactive Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>
        </div>

        <div className="grow hidden lg:flex items-center justify-center space-x-6 xl:space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative py-2 text-sm xl:text-[16px] font-bold text-gray-800 group whitespace-nowrap"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-black transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
            </Link>
          ))}
        </div>

        <div className="w-64 xl:w-80 hidden lg:flex items-center justify-center lg:border-l lg:border-dashed lg:border-gray-300 px-3 xl:px-6 gap-2 xl:gap-4">
          <div className="bg-[#F9F9F9] p-2 xl:p-3 rounded-xl border border-gray-100">
            <Phone className="w-5 h-5 xl:w-6 xl:h-6 text-black fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] xl:text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
              Get Free Quote
            </span>
            <span className="text-base xl:text-lg font-black text-black leading-none">
              +91 98268 35263
            </span>
          </div>
        </div>

        <div className="lg:hidden flex items-center px-4 sm:px-6 ml-auto">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex flex-col gap-1 p-2 hover:bg-gray-50 rounded transition-colors"
            aria-label="Toggle menu"
          >
            <div className={`w-5 h-0.5 bg-black transition-transform ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-5 h-0.5 bg-black transition-opacity ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-5 h-0.5 bg-black transition-transform ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <div className="px-4 sm:px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="block text-base sm:text-lg font-bold text-gray-800 py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-200">
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-black fill-current" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Get Free Quote
                  </span>
                  <span className="text-base font-black text-black">
                    +91 98268 35263
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;