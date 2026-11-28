import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import CheckList from '../components/CheckList';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

function Project({ project }) {
  usePageMeta({ title: `${project.title} (Concept)`, description: `Illustrative concept. ${project.brief}` });

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = project.services.map((slug) => services.find((service) => service.slug === slug));

  return (
    <>
      <PageHero
        image={project.image}
        eyebrow={`${project.category} · Concept`}
        title={project.title}
        lead={project.summary}
        crumbs={[{ to: '/projects', label: 'Projects' }]}
        current={project.title}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="eyebrow !font-sans text-gold-700">Concept overview</h2>
              <p className="mt-5 font-display text-xl font-semibold leading-relaxed text-navy-950 sm:text-2xl">{project.brief}</p>
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="display-wide text-2xl font-bold sm:text-3xl">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed">{project.challenge}</p>
            </Reveal>
          </div>

          <aside className="lg:col-span-4" aria-label="Concept facts">
            <Reveal delay={0.1} className="border-t-4 border-gold-400 bg-concrete-100 p-7 sm:p-8">
              <dl className="space-y-5">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em]">Category</dt>
                  <dd className="mt-1 font-bold text-navy-950">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em]">Status</dt>
                  <dd className="mt-1 font-bold text-navy-950">Illustrative concept</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em]">Related services</dt>
                  <dd className="mt-2">
                    <ul className="divide-y divide-concrete-200">
                      {related.map((service) => (
                        <li key={service.slug}>
                          <Link to={`/services#${service.slug}`} className="flex items-center justify-between gap-3 py-2.5 font-bold text-navy-950 hover:text-gold-700">
                            {service.title}
                            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-concrete-200 pt-6 text-sm leading-relaxed">
                Illustrative concept for demonstration only. This is not a completed project, and the photograph is
                representative stock imagery.
              </p>
              <Link to="/contact" state={{ projectType: project.enquiry }} className="btn btn-navy mt-6 w-full">
                Discuss a Similar Project <ArrowRight aria-hidden="true" />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="blueprint-grid bg-navy-900 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="approach-title" tone="dark" eyebrow="Proposed Approach" title="How the concept would respond" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {project.approach.map((step, stepIndex) => (
              <Reveal as="li" key={step.title} delay={stepIndex * 0.1} className="border-t border-white/20 pt-6">
                <span aria-hidden="true" className="display-wide font-display text-4xl font-extrabold text-gold-400">0{stepIndex + 1}</span>
                <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="border-b border-concrete-200 pb-5 text-2xl font-bold">Concept scope</h2>
            <CheckList items={project.scope} className="mt-6 text-lg" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="border-b border-concrete-200 pb-5 text-2xl font-bold">Key considerations</h2>
            <CheckList items={project.considerations} className="mt-6 text-lg" />
          </Reveal>
        </div>
      </section>

      <nav aria-label="More project concepts" className="grid gap-px bg-white/15 md:grid-cols-2">
        {[
          { item: previous, label: 'Previous concept', icon: ArrowLeft, align: '' },
          { item: next, label: 'Next concept', icon: ArrowRight, align: 'md:items-end md:text-right' },
        ].map(({ item, label, icon: Icon, align }) => (
          <Link key={label} to={`/projects/${item.id}`} className={`group flex flex-col bg-navy-950 px-6 py-12 transition-colors hover:bg-navy-800 sm:px-12 ${align}`}>
            <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </span>
            <span className="display-wide mt-4 font-display text-2xl font-bold text-white">{item.title}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);
  return project ? <Project project={project} /> : <NotFound />;
}
