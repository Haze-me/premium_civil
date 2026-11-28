import { useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import WhyChooseUs from './sections/WhyChooseUs';
import Process from './sections/Process';
import CallToAction from './sections/CallToAction';
import Contact from './sections/Contact';
import { navLinks } from './data/site';
import { useScrollSpy } from './hooks/useScrollSpy';
import { scrollToSection } from './hooks/scrollToSection';

const sectionIds = navLinks.map((link) => link.id);

export default function App() {
  const { active, scrolled, deep } = useScrollSpy(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preset, setPreset] = useState(null);

  const enquire = (type) => {
    setPreset({ type });
    // Wait a frame so the dialog has closed and returned focus first.
    requestAnimationFrame(() => scrollToSection('contact'));
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-[60] bg-gold-400 px-4 py-3 font-bold text-navy-950 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to main content
        </a>
        <Navbar active={active} scrolled={scrolled} onMenuChange={setMenuOpen} />
        {/* inert keeps keyboard focus inside the open mobile menu. */}
        <main id="main" inert={menuOpen} tabIndex={-1} data-focus-target="">
          <Hero />
          <About />
          <Services />
          <Projects onEnquire={enquire} />
          <WhyChooseUs />
          <Process />
          <CallToAction />
          <Contact preset={preset} />
        </main>
        <div inert={menuOpen}>
          <Footer />
          <BackToTop visible={deep && !menuOpen} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
