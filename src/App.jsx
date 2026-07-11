import { Analytics } from '@vercel/analytics/react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ParticleBg from './components/effects/ParticleBg';
import Hero from './components/sections/Hero';
import AboutMe from './components/sections/AboutMe';
import WorkExperience from './components/sections/WorkExperience';
import SkillsClassified from './components/sections/SkillsClassified';
import PersonalProjects from './components/sections/PersonalProjects';
import BrandDivider from './components/sections/BrandDivider';
import ClientProjects from './components/sections/ClientProjects';
import Services from './components/sections/Services';
import BrandCarousel from './components/sections/BrandCarousel';
import Testimonials from './components/sections/Testimonials';
import Recommendations from './components/sections/Recommendations';
import ContactCTA from './components/sections/ContactCTA';
import config from './data/config';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <ParticleBg />
      <Header />
      <main className="relative z-10">
        {/* PERSONAL IDENTITY — Soledayo Fadakinte */}
        <Hero />
        <AboutMe />
        <WorkExperience />
        <SkillsClassified />
        <PersonalProjects />
        {config.showRecommendations && <Recommendations />}

        {/* BRAND DIVIDER */}
        <BrandDivider />

        {/* BUSINESS IDENTITY — TechyTro Software Development */}
        <ClientProjects />
        <Services />
        <BrandCarousel />
        {config.showTestimonials && <Testimonials />}
        <ContactCTA />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

