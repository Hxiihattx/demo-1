import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustLogos from './components/TrustLogos';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { navLinks } from './data';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white text-ink">
      <Header links={navLinks} isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      <main>
        <Hero />
        <TrustLogos />
        <ProblemSection />
        <SolutionSection />
        <Services />
        <Portfolio />
        <Process />
        <About />
        <WhyChooseUs />
        <Stats />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
