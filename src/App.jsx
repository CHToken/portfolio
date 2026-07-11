import { Analytics } from '@vercel/analytics/react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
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
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-ink-100 focus:text-paper focus:text-sm focus:font-mono focus:outline-none"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <AboutMe />
        <WorkExperience />
        <SkillsClassified />
        <PersonalProjects />
        {config.showRecommendations && <Recommendations />}
        <BrandDivider />
        <ClientProjects />
        <Services />
        <BrandCarousel />
        {config.showTestimonials && <Testimonials />}
        <ContactCTA />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
