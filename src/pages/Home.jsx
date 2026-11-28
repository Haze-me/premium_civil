import Hero from '../components/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Projects from '../sections/Projects';
import CallToAction from '../sections/CallToAction';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta();
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <CallToAction />
    </>
  );
}
