"use client";

import Link from 'next/link';
import ServicesSection from '../../components/Home/ServicesSection';
import TestimonialSlider from '../../components/Home/TestimonialSlider';
import FlitzAdvantage from '../../components/Services-components/FlitzAdvantage';
import Image from 'next/image';
import React from 'react';

const ServicePage = () => {
    return (
        <main className="min-h-screen bg-white">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-16 lg:py-20">
                <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 items-center">

                    <div className="space-y-6 sm:space-y-8 md:space-y-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-[#141414] leading-tight sm:leading-normal tracking-tight">
                            Engineering Digital Excellence
                        </h1>

                        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-[#494252] font-medium leading-relaxed">
                            We don&apos;t just talk about the future; we build it.
                            Below is a curated selection of digital transformations where strategy, design,
                            and engineering converged to create measurable market impact.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            <Link
                                href="/Contact"
                                className="bg-[#1a1a1a] text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans w-full sm:w-auto text-center">
                                Get Started 
                            </Link>
                            <Link
                                href="/Contact"
                                className="bg-[#1a1a1a] text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans w-full sm:w-auto text-center">
                                Get a Free Consultation
                            </Link>
                        </div>
                        <div>
                            <Image
                                src="https://flitz-interactive.vercel.app/images/services/Services.png"
                                alt="Services Overview"
                                width={800}
                                height={600}
                                className="w-full h-auto object-contain rounded-lg sm:rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <ServicesSection />
            <FlitzAdvantage />
            <TestimonialSlider />
        </main>
    );
};

export default ServicePage;