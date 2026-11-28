import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectGrid from '../components/ProjectGrid';
import DemoNote from '../components/DemoNote';
import { projects } from '../data/projects';

/** Home page preview of the first four concepts. */
export default function Projects() {
  return (
    <section aria-labelledby="projects-title" className="bg-navy-950 py-20 sm:py-28 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-16">
          <SectionHeading id="projects-title" tone="dark" eyebrow="Featured Projects" title="Concepts shaped around practical challenges" />
          <DemoNote />
        </div>
        <ProjectGrid items={projects.slice(0, 4)} className="mt-14" />
        <div className="mt-12 text-center">
          <Link to="/projects" className="btn btn-gold">
            View All Projects <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
