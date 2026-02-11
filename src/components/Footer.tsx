"use client";

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Navigation with direct paths
  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/Services" },
    { name: "Portfolio", href: "/Portfolio" },
    { name: "About Us", href: "/About" },
    { name: "Blogs", href: "/Blogs" },
    { name: "Contact Us", href: "/Contact" }
  ];

  // Updated services with specific slugs for dynamic routing
  const services1 = [
    { name: "Web Development", slug: "web" },
    { name: "App Development", slug: "App-development" },
    { name: "Software Development", slug: "software-development" },
    { name: "SaaS Product", slug: "saas-product" },
    { name: "ERP Solutions", slug: "ERP" }
  ];
  
  const services2 = [
    { name: "AI/ML Operations", slug: "ai-ml-operations" },
    { name: "IoT (Internet of Things)", slug: "iot" },
    { name: "Blockchain", slug: "blockchain" }
  ];

  const socials = [
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Twitter", href: "https://twitter.com" },
    { name: "Instagram", href: "https://instagram.com" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0A0A0A] text-white pt-20 pb-10 px-6 md:px-12 relative overflow-hidden">
      
      {/* Background Decorative Text */}
      <div className="relative mb-20">
        <h2 className="text-[12vw] font-semibold text-[#2d2d2d] leading-none tracking-widest uppercase select-none">
          Interactive
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 border-t border-gray-900 pt-16">

        {/* 1. Navigation */}
        <div className="space-y-6">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] border-l border-gray-800 pl-4">
            Navigation
          </h3>
          <ul className="space-y-3 pl-4">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="text-gray-500 hover:text-white transition-colors text-sm font-medium">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Services Column 1 - Specific Routing */}
        <div className="space-y-6">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] border-l border-gray-800 pl-4">
            Services
          </h3>
          <ul className="space-y-3 pl-4">
            {services1.map((service) => (
              <li key={service.slug}>
                {/* Routes to specific service page */}
                <Link href={`/Services/${service.slug}`} className="text-gray-500 hover:text-white transition-colors text-sm font-medium">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Services Column 2 - Specific Routing */}
        <div className="lg:pt-10 space-y-3 pl-4 md:pl-0">
          {services2.map((service) => (
            <Link key={service.slug} href={`/Services/${service.slug}`} className="block text-gray-500 hover:text-white transition-colors text-sm font-medium">
              {service.name}
            </Link>
          ))}
        </div>

        {/* 4. Contact Info */}
        <div className="space-y-6">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] border-l border-gray-800 pl-4">
            Contact
          </h3>
          <ul className="space-y-4 pl-4">
            <li className="flex items-center gap-3 text-gray-500 text-sm">
              <Phone size={14} className="shrink-0" />
              <span>+91 98268 35263</span>
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm">
              <Mail size={14} className="shrink-0" />
              <span>info@flitzinteractive.com</span>
            </li>
            <li className="flex items-start gap-3 text-gray-500 text-sm">
              <MapPin size={14} className="mt-1 shrink-0" />
              <span className="leading-snug">B-608, WTT, Ahmedabad</span>
            </li>
          </ul>
        </div>

        {/* 5. Socials */}
        <div className="space-y-6">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] border-l border-gray-800 pl-4">
            Socials
          </h3>
          <ul className="space-y-3 pl-4">
            {socials.map((social) => (
              <li key={social.name}>
                <Link href={social.href} target="_blank" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-medium group">
                  {social.name}
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-600 text-sm">
          © {currentYear} Flitz Interactive
        </p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors group text-sm font-bold uppercase tracking-widest"
        >
          <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          Back to top
        </button>
      </div>
    </footer>
  );
};

export default Footer;