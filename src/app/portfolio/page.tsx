"use client";

import PortfolioSection from '../../components/Home/PortfolioSection';
import Link from 'next/link';
import React from 'react';

const portfolioPage = () => {
    return (
        <main className="min-h-screen bg-white">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-16 lg:py-20">
                <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 items-center">

                    <div className="space-y-6 sm:space-y-8 md:space-y-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-bold text-[#141414] leading-tight sm:leading-normal tracking-tight">
                            Our Proof of Innovation
                        </h1>

                        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-[#494252] font-medium leading-relaxed">
                            We don&apos;t just talk about the future; we build it.
                            Below is a curated selection of digital transformations where strategy, design,
                            and engineering converged to create measurable market impact.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            <Link
                                href="/Contact"
                                className="bg-[#111111] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-sans text-base sm:text-lg flex items-center gap-2 hover:bg-black transition-all hover:scale-105">
                                Start Projects
                            </Link>
                            <Link
                                href="/Contact"
                                className="bg-[#111111] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans">
                                Get a Free Consultation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <PortfolioSection />
        </main>
    );
};

export default portfolioPage;