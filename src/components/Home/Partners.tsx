"use client";

import React from 'react';
import Image from 'next/image';

const Partners = () => {
  const partnerLogos = [
    { name: "Fiixxo", src: "https://fixxotech.com/FxxoLogo.jpg" },
    { name: "Evara Dairy Farm", src: "https://retail.kemfree.com/cdn/shop/collections/IMG_9389_JPEG.jpg?v=1766237450" },
    { name: "V&P HR Solutions", src: "https://vnphrsolutions.com/wp-content/uploads/2025/01/logo-vnp.png" },
    { name: "white", src: "https://media.licdn.com/dms/image/v2/D4D0BAQGm5yPuHmjrfQ/company-logo_200_200/company-logo_200_200/0/1699273828076/white_mediamarketing_logo?e=2147483647&v=beta&t=yd2aTm3aH69gWMwUlreIRkD8nhJF9KqTcX85pLVI7ZA" },
    { name: "", src: "https://static.vecteezy.com/system/resources/thumbnails/047/656/219/small/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg" },
  ];

  return (
    <section className="w-full bg-white relative mt-8 sm:mt-12 md:mt-16">
      <div className="relative flex items-center justify-center w-full py-6 sm:py-8 md:py-10">
        <div className="absolute inset-0 flex items-center px-4">
          <div className="w-full border-t border-dashed border-gray-300"></div>
        </div>
        
        <div className="relative z-10 bg-[#F8F9FB] px-4 sm:px-6 py-2 rounded-full border border-gray-200">
          <span className="text-xs sm:text-sm font-bold text-gray-800 tracking-tight text-center">
            Trusted Partners Worldwide for Success
          </span>
        </div>
      </div>

      <div className="w-full overflow-hidden py-6 sm:py-8 md:py-12">
        <div className="flex animate-marquee gap-8 sm:gap-12 md:gap-16 opacity-60">
          {[...partnerLogos, ...partnerLogos].map((logo, index) => (
            <div key={`${logo.name}-${index}`} className="flex items-center justify-center grayscale  duration-500 shrink-0">
              <Image 
                src={logo.src} 
                alt={logo.name} 
                width={150}
                height={50}
                className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;