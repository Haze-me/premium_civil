import { useState } from 'react';
import PageHero from '../components/PageHero';
import ProjectGrid from '../components/ProjectGrid';
import DemoNote from '../components/DemoNote';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import CallToAction from '../sections/CallToAction';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

const categories = ['All', ...projects.map((project) => project.category)];

const principles = [
  { title: 'Start with the challenge', text: 'Each concept begins with the problem the site or client presents, not with a finished picture.' },
  { title: 'Compare before committing', text: 'Options are weighed for safety, buildability, cost and long-term maintenance.' },
  { title: 'Plan how it gets built', text: 'Access, staging and neighbours are considered while the design can still respond.' },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  usePageMeta({
    title: 'Projects',
    description: 'Illustrative engineering project concepts: commercial, residential, highway, bridge, industrial and urban infrastructure.',
  });

  return (
    <>
      <PageHero
        image="projectsBanner"
        eyebrow="Projects"
        title="Concepts shaped around practical challenges"
        lead="Six illustrative concepts showing how different kinds of engineering problem might be approached."
      />

      <section aria-label="Project concepts" className="bg-navy-950 py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  className={`min-h-11 border px-4 py-2 text-sm font-bold transition-colors ${
                    filter === category ? 'border-gold-400 bg-gold-400 text-navy-950' : 'border-white/25 text-white hover:border-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <DemoNote className="shrink-0" />
          </div>
          <p className="sr-only" role="status">
            Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          </p>
          <ProjectGrid key={filter} items={shown} className="mt-10" />
        </div>
      </section>

      <section aria-labelledby="thinking-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="thinking-title" eyebrow="Behind The Concepts" title="How we think about a project" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.1} className="border-t-2 border-navy-950 pt-6">
                <span aria-hidden="true" className="display-wide font-display text-4xl font-extrabold text-gold-700">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
