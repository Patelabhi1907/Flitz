import Hero from "../components/Home/Hero";
import Partners from "../components/Home/Partners";
import ServiceMarquee from "../components/Home/ServiceMarquee";
import AboutSection from "../components/Home/AboutSection";
import StatsSection from "../components/Home/StatsSection";
import ServicesSection from "../components/Home/ServicesSection";
import PortfolioSection from "../components/Home/PortfolioSection";
import WorkingProcess from "../components/Home/WorkingProcess";
import TestimonialSlider from "../components/Home/TestimonialSlider";
import RecentArticles from "../components/Home/RecentArticles";


export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Partners />
      <AboutSection />
      <StatsSection/>
      <ServicesSection/>
      <PortfolioSection/>
      <WorkingProcess/>
      <ServiceMarquee />
      <TestimonialSlider/>
      <RecentArticles/>
    </main>
  );
}
