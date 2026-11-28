import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

// Editorial rhythm on a 12-column grid: wide/narrow, narrow/wide, then halves.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6'];

export default function ProjectGrid({ items, className = '' }) {
  return (
    <ul className={`grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5 ${className}`}>
      {items.map((project, index) => (
        <li
          key={project.id}
          // A last card with no partner fills its row.
          className={items.length % 2 === 1 && index === items.length - 1 ? 'md:col-span-2 lg:col-span-12' : spans[index % spans.length]}
        >
          <Reveal delay={(index % 2) * 0.1} className="h-full">
            <ProjectCard project={project} sizes="(min-width:1024px) 55vw, (min-width:768px) 50vw, 100vw" />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
