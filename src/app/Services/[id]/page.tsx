"use client";

import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { servicesContent } from '../../../data/services-content';

type Phase = { title: string; text: string };
type SecurityPoint = { title: string; text: string };
type ServiceCapability = { title: string; text: string };

const DefaultServicePage = () => {
  const params = useParams();
  const rawId = params.id as string;

  // Map folder names to service IDs
  const idMap: Record<string, string> = {
    'Web': 'web',
    'Software-Development': 'Software-Development',
    'App-Development': 'App-Development',
    'saas-product': 'saas-product',
    'iot': 'iot',
    'ERP': 'ERP',
    'blockchain': 'blockchain',
    'ar-vr': 'ar-vr',
    'ai-ml-operations': 'ai-ml-operations'
  };

  const serviceId = idMap[rawId] || rawId;
  const content = (servicesContent as Record<string, typeof servicesContent.web>)[serviceId] || servicesContent['web'];

  return (
    <main className="w-full bg-white text-[#1A1A1A] py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24">

        <header className="space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {content.title} - {content.id === 'web' ? 'Digital Ecosystems Engineered for Impact' :
              content.id === 'app-development' ? 'Make your presence on hand!' :
                content.graphicTitle}
          </h1>
          <p className="text-gray-500 font-medium text-base sm:text-lg md:text-xl mt-4 sm:mt-6 md:mt-10">
            {content.heroDescription}
          </p>
        </header>

          <div className="rounded-xl sm:rounded-[20px] flex flex-col items-center overflow-hidden bg-gray-50">
          <div className="relative w-full aspect-video">
            <Image
              src={content.mainImage}
              fill
              className="object-contain"
              alt={content.graphicTitle}
              priority
            />
          </div>
        </div>

        <section className="space-y-8 sm:space-y-12 md:space-y-16">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">{content.methodologyHeading}</h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-medium">
              {content.methodologySubtext}
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8 md:space-y-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
              {content.ctaText}
            </h3>
            {content.phases.map((phase: Phase, i: number) => (
              <div key={i} className="space-y-2">
                <h4 className="text-base sm:text-lg md:text-xl font-bold">{phase.title}</h4>
                <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">{phase.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 sm:space-y-8 md:space-y-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">Service Capabilities:</h2>
          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {content.serviceCapabilities.map((cap: ServiceCapability, i: number) => (
              <div key={i} className="space-y-2">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{cap.title}</h3>
                <p className="text-sm sm:text-base text-gray-500 font-medium">{cap.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 sm:space-y-8 md:space-y-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[1000] tracking-tight">The Toolkit</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 sm:gap-6 md:gap-8 items-center justify-items-center">
            {content.tools.map((tool, i) => (
              <div key={i} className="flex flex-col items-center gap-2 sm:gap-3 group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#F8F9FB] rounded-full flex items-center justify-center p-3 sm:p-4 transition-transform hover:scale-110">
                  <Image
                    src={tool.src}
                    alt={tool.name}
                    width={48}
                    height={48}
                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 grayscale opacity-70 group-hover:grayscale-0 transition-all"
                  />
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-black text-center">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 sm:space-y-6 md:space-y-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {content.id === 'app-development' ? 'Fort Knox in a Sandbox.' :
              content.id === 'erp' ? 'Your Data, Ironclad.' : 'Fortified by Design.'}
          </h2>
          <div className="space-y-4">
            {content.securityPoints.map((item: SecurityPoint, i: number) => (
              <div key={i} className="flex items-start gap-2 sm:gap-3 text-gray-600 font-medium text-sm sm:text-base">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#1A1A1A] mt-0.5 sm:mt-1 shrink-0" />
                <span><strong className="text-[#1A1A1A]">{item.title}:</strong> {item.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 sm:space-y-8">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">Your vision, our expertise.</h2>
            <p className="text-sm sm:text-base text-gray-500 font-medium max-w-2xl">
              Discover how our integrated approach to design and development can revitalize your brand image, engage your audience, and drive growth.
            </p>
            <div className='border-t border-black'></div>
          </div>
          <Link
            href="/Contact"
            className="bg-[#1a1a1a] text-white px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-lg sm:rounded-xl text-base sm:text-lg hover:bg-black transition-all transform hover:scale-105 font-sans inline-block text-center">
            {content.ctaText}
          </Link>
        </section>
      </div>
    </main>
  );
};

export default DefaultServicePage;