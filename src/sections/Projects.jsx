import { useState } from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectDialog from '../components/ProjectDialog';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';

// Editorial rhythm on a 12-column grid: wide/narrow, narrow/wide, then halves.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6'];

export default function Projects({ onEnquire }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-navy-950 py-20 sm:py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-16">
          <SectionHeading id="projects-title" tone="dark" eyebrow="Featured Projects" title="Concepts shaped around practical challenges" />
          <Reveal delay={0.1} className="flex max-w-sm gap-3 border border-white/15 p-4 text-sm leading-relaxed text-white/75">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-300" />
            <p>
              <strong className="text-white">Demonstration portfolio.</strong> These are illustrative concepts with
              representative photography, not completed Apex projects.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {projects.map((project, index) => (
            <li key={project.id} className={spans[index]}>
              <Reveal delay={(index % 2) * 0.1} className="h-full">
                <ProjectCard project={project} sizes="(min-width:1024px) 55vw, (min-width:768px) 50vw, 100vw" onView={setSelected} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} onEnquire={onEnquire} />
    </section>
  );
}
