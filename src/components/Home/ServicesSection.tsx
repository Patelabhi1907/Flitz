"use client";

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

const services = [
    {
        title: "Web Development",
        desc: "High-Performance Web Architectures",
        details: "Building scalable, SEO-optimized web applications using Next.js and React.",
        img: "/images/web-development.svg",
        href: "/Services/Web",
    },
    {
        title: "App Development",
        desc: "Next-Gen Mobile Ecosystems",
        details: "Native and cross-platform mobile solutions for iOS and Android devices.",
        img: "/images/app-development.svg",
        href: "/Services/App-Development",
    },
    {
        title: "Software Development",
        desc: "Bespoke Enterprise Engineering",
        details: "Custom software tailored to solve complex business logic and workflows.",
        img: "/images/software-development.svg",
        href: "/Services/Software-Development",
    },
    {
        title: "ERP Solutions",
        desc: "Intelligent Resource Planning",
        details: "Unified systems to manage production, inventory, and global logistics.",
        img: "/images/erp.svg",
        href: "/Services/ERP",
    },
    {
        title: "SaaS Product",
        desc: "Scalable SaaS Architectures",
        details: "Cloud-native architectures designed for multi-tenancy and high availability.",
        img: "/images/sass.svg",
        href: "/Services/saas-product",
    },
    {
        title: "AI/ML Operations",
        desc: "Predictive Intelligence & Automation",
        details: "Integrating machine learning models to automate data-driven decision making.",
        img: "/images/ai-ml.svg",
        href: "/Services/ai-ml-operations",
    },
    {
        title: "IoT(Internet of Things)",
        desc: "Connected Smart Ecosystems",
        details: "Bridging the physical and digital worlds. We build secure software for smart devices, enabling real-time data collection, remote monitoring, and seamless hardware-software synchronization.",
        img: "/images/iot.svg",
        href: "/Services/iot",
    },
    {
        title: "Blockchain",
        desc: "Decentralized Trust Infrastructures",
        details: "Future-proof your transactions. We develop smart contracts, dApps, and private blockchain networks that ensure transparency, security, and immutable data integrity.",
        img: "/images/blockchain.svg",
        href: "/Services/blockchain",
    },
    {
        title: "AR/VR",
        desc: "Immersive Digital Realities",
        details: "Blurring the line between what is real and what is possible. We create high- fidelity AR/VR experiences for training, retail, and entertainment that captivate audiences.",
        img: "/images/ar-vr.svg",
        href: "/Services/ar-vr",
    },
];

const ServicesSection = () => {
    return (
        <>
            <section className="w-full bg-[#0a0a0a] py-32 px-6">
                <div className="max-w-7xl mx-auto text-center space-y-10">
                    <h1 className="text-2xl md:text-5xl font-[1000] text-white leading-[1.05] tracking-tight">
                        Comprehensive Capabilities. Singular Focus.
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-medium max-w-4xl mx-auto">
                        In an ecosystem defined by rapid change, you need a partner who speaks the
                        language of tomorrow. We merge creative intuition with technical rigor to
                        deliver end-to-end solutions that are scalable, secure, and spectacular.
                    </p>
                </div>
            </section>

            <section className="w-full bg-[#0a0a0a] py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="relative group p-[1px rounded-[20px] overflow-hidden bg-liner-to-b from-gray-800 to-transparent flex flex-col">
                                <Image
                                    src={service.img}
                                    alt={service.title}
                                    width={400}
                                    height={400}
                                    className="w-full h-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 ml-3 p-8">
                                    <h3 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-orange-500 transition-colors">
                                        {service.title}
                                    </h3>
                                </div>

                                <div className="absolute inset-0 ml-3 mt-10 p-8">
                                    <p className="text-gray-400 font-bold text-sm tracking-widest ">
                                        {service.desc}
                                    </p>
                                </div>

                                <div className="absolute inset-0 ml-10 mt-18 p-8 mr-5">
                                    <p className="absolute top-8 left-0 text-gray-300 font-medium text-base opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                        {service.details}
                                    </p>
                                </div>

                                <div className="absolute inset-0 flex items-end justify-end mb-5 opacity-100 md:opacity-0 translate-x-0 md:translate-x-12 md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-700 ease-out">
                                    {service.href ? (
                                        <Link
                                            href={service.href}
                                            className="text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg sm:rounded-xl font-[550] text-sm sm:text-base md:text-lg flex items-center gap-2 hover:bg-transparent hover:text-white shadow-2xl transition-all">
                                            Explore <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                                        </Link>
                                    ) : (
                                        <button className="text-white px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg sm:rounded-xl font-[550] text-sm sm:text-base md:text-lg flex items-center gap-2 hover:bg-transparent hover:text-white shadow-2xl transition-all">
                                            Explore <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default ServicesSection;