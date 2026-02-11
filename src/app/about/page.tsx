"use client";
import Image from 'next/image';
import Partners from '../../components/Home/Partners';
import ServicesSection from '../../components/Home/ServicesSection';
import Link from 'next/link';

const AboutPage = () => {
  const stats = [
    { title: "7+ Years", desc: "of Innovation: Not just time passed, but eras defined." },
    { title: "500+", desc: "Digital Transformations: Brands elevated from local players to global contenders." },
    { title: "30+", desc: "Industry Accolades: Recognition for pushing boundaries, not just filling space." },
    { title: "100%", desc: "Client Obsession: We measure our success by your bottom line." }
  ];

  const philosophy = [
    { title: "Radical Innovation", text: "We don't follow trends; we set them. We leverage emerging tech to ensure your brand is future-proofed." },
    { title: "Precision at Scale", text: "Beauty without function is just decoration. We build robust, scalable systems that perform flawlessly." },
    { title: "Human-First Design", text: "Technology is the tool; connection is the goal. We design intuitive journeys that feel inevitable." },
    { title: "Data-Driven Strategy", text: "We leave nothing to chance. Every creative decision is backed by deep analytics for maximum ROI." }
  ];

  const team = [
    { name: "Ankit Dalsaniya", role: "Founder & CEO", img: "https://flitz-interactive.vercel.app/images/team-members/Ankit-Dalsaniya.png" },
    { name: "Dev Ahir", role: "Founder & CTO", img: "https://flitz-interactive.vercel.app/images/team-members/Dev-Ahir.png" },
    { name: "Nisha Soni", role: "VP of Finance & Accounting", img: "https://flitz-interactive.vercel.app/images/team-members/Nisha-Soni.png" },
    { name: "Dharmendra Rajput", role: "Director", img: "https://flitz-interactive.vercel.app/images/team-members/Dharmendra-Rajput.png" },
  ];

  return (
    <main className="w-full bg-white text-[#1A1A1A] overflow-x-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 text-center space-y-6 sm:space-y-8 md:space-y-10">
        <h1 className="sr-only">About Flitz Interactive</h1>
        <p className="max-w-4xl mx-auto text-sm sm:text-base md:text-lg lg:text-2xl font-medium leading-relaxed text-gray-700">
          We don&apos;t just build websites; we <span className="text-black font-bold">engineer digital ecosystems</span>. At Flitz Interactive, we bridge the gap between human intuition and technological precision.
        </p>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <Link
            href="/Services"
            className="bg-[#111111] text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-md font-bold text-xs sm:text-sm hover:bg-black transition-all hover:scale-105 active:scale-95">
            Our Services
          </Link>
          <Link
            href="/Contact"
            className="bg-[#E47937] text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-md font-bold text-xs sm:text-sm hover:bg-[#d36826] transition-all hover:scale-105 active:scale-95">
            Get Free Consultation
          </Link>
        </div>

        <div className="relative w-full aspect-video sm:aspect-16/8 rounded-xl sm:rounded-[20px] md:rounded-[40px] overflow-hidden shadow-2xl">
          <Image
            src="/images/a-img1.png"
            fill
            priority
            className="object-cover"
            alt="Flitz Interactive Team Collaboration"
          />
        </div>
      </section>



      {/* Stats Grid */}
      <section className="max-w-7xl mx-auto py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#F8F9FB] p-6 sm:p-8 md:p-10 rounded-xl sm:rounded-[20px] space-y-3 sm:space-y-4 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">{stat.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-20 items-center">
        <div className="relative w-full aspect-4/5 rounded-2xl sm:rounded-[30px] md:rounded-[40px] overflow-hidden">
          <Image
            src="/images/a-img2.png"
            fill
            className="object-cover"
            alt="Our Creative Process"
          />
        </div>
        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          <div className="space-y-3 sm:space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Our Culture</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[1000] tracking-tight">The Flitz Philosophy</h2>
            <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
              We leverage emerging tech to ensure your brand is future-proofed before the future even arrives.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-10 md:gap-x-12 gap-y-6 sm:gap-y-8 md:gap-y-10">
            {philosophy.map((item, i) => (
              <div key={i} className="space-y-2 sm:space-y-3 pt-4 sm:pt-6 border-t border-gray-100">
                <h4 className="font-black text-base sm:text-lg">{item.title}</h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
          <Link href="/Contact" className="inline-flex bg-[#111111] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-black text-base sm:text-lg items-center gap-2 hover:bg-black transition-all hover:translate-x-1">
            Start a Project
          </Link>
        </div>
      </section>

      <Partners />
      <ServicesSection />

      {/* Team Section - Auto-Scrolling */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 space-y-10 sm:space-y-12 md:space-y-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[1000] tracking-tight">The Minds Behind the Motion</h2>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
            We are a collective of dreamers, doers, and digital artisans united by a shared obsession with excellence.
          </p>
        </div>

        <div className='container'>
          <div className="relative flex overflow-x-hidden">
            <div className="flex animate-marquee gap-4 sm:gap-6 md:gap-8 py-4">
              {team.map((member, i) => (
                <div key={`set1-${i}`} className="w-56 sm:w-64 md:w-70 lg:w-87.5 space-y-4 sm:space-y-6 group shrink-0">
                  <div className="relative aspect-3/4 bg-[#F1F1F1] rounded-2xl sm:rounded-[30px] overflow-hidden">
                    <Image
                      src={member.img}
                      fill
                      className="object-cover  transition-all  ease-in-out"
                      alt={member.name}
                    />
                  </div>
                  <div className="space-y-1 text-center">
                    <h4 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight">{member.name}</h4>
                    <p className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-widest">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;