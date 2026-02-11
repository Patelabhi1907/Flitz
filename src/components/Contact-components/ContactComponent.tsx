"use client";

import React from 'react';
import Image from 'next/image';

const ContactComponent = () => {
  return (
    <div className='bg-[#F8F9FB]'>
    <section className="w-full py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-start">
        
        {/* Left Column: Portrait Image */}
        <div className="relative">
          <div className="rounded-2xl sm:rounded-[30px] md:rounded-[40px] overflow-hidden aspect-4/5 shadow-xl">
            <Image 
              src="/images/contact-us-image.webp" 
              alt="Contact Support" 
              width={600}
              height={750}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="flex flex-col space-y-8">
          <div className="space-y-4">
            <span className="bg-white text-[#1A1A1A] px-4 py-1.5 rounded-lg text-sm font-medium border border-gray-100">
              Get in touch
            </span>
            <h2 className="m-3 sm:m-4 md:m-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tighter border-b border-gray-200 pb-4 sm:pb-6 md:pb-8">
              Send Your Message
            </h2>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4">
            {/* Name Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-[#1A1A1A] ml-2">Name*</label>
              <input 
                type="text" 
                placeholder="Thomas Alison"
                className="w-full p-3 sm:p-4 md:p-5 bg-white border text-[#5b5e62] border-gray-200 rounded-xl sm:rounded-2xl focus:outline-none focus:border-black transition-colors text-sm sm:text-base"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-[#1A1A1A] ml-2">Email*</label>
              <input 
                type="email" 
                placeholder="example@domain.com"
                className="w-full p-5 bg-white border  text-[#5b5e62] border-gray-200 rounded-2xl focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Phone Number Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-[#1A1A1A] ml-2">Phone Number*</label>
              <input 
                type="tel" 
                placeholder="+91 123 456789"
                className="w-full p-5 bg-white border  text-[#5b5e62] border-gray-200 rounded-2xl focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Budget Field */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-[#1A1A1A] ml-2">Budget*</label>
              <input 
                type="text" 
                placeholder="Type Your Budget"
                className="w-full p-5 bg-white border  text-[#5b5e62] border-gray-200 rounded-2xl focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Message Field */}
            <div className="col-span-1 md:col-span-2 space-y-3">
              <label className="text-sm font-medium text-[#1A1A1A] ml-2">Inquiry about</label>
              <textarea 
                rows={6}
                placeholder="Write your message"
                className="w-full p-5 bg-white border  text-[#5b5e62] border-gray-200 rounded-2xl focus:outline-none focus:border-black transition-colors resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="col-span-1 md:col-span-2 pt-4">
              <button 
                type="submit"
                className="bg-[#111111] text-white px-8 py-3 sm:px-10 sm:py-4 md:px-12 md:py-5 rounded-lg sm:rounded-xl font-[1000] text-base sm:text-lg md:text-xl hover:bg-black transition-all shadow-xl active:scale-95 w-full sm:w-auto"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
    </div>
  );
};

export default ContactComponent;