import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import SmartImage from './SmartImage';
import { images } from '../data/images';

/** Native <dialog>: focus trapping, Escape and focus return come with it. */
export default function ProjectDialog({ project, onClose, onEnquire }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!project || !dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && close()}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto overscroll-contain bg-white p-0 backdrop:bg-navy-950/80 backdrop:backdrop-blur-sm"
    >
      {/* First in the DOM so it receives focus on open (the dialog then stays at the top),
          and sticky so it stays reachable while the content scrolls. */}
      <div className="sticky top-0 z-10 h-0">
        <button
          type="button"
          onClick={close}
          aria-label="Close project details"
          className="absolute right-3 top-3 flex size-11 items-center justify-center bg-white text-navy-950 shadow-lg hover:bg-gold-400"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="grid lg:grid-cols-2">
        <SmartImage image={images[project.image]} sizes="(min-width:1024px) 32rem, 100vw" className="aspect-[16/10] lg:aspect-auto lg:min-h-full" />
        <div className="p-6 sm:p-10">
          <p className="pr-12 text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{project.category}</p>
          <h3 id="project-dialog-title" className="display-wide mt-3 text-2xl font-bold sm:text-3xl">{project.title}</h3>
          <p className="mt-4 leading-relaxed">{project.brief}</p>
          <h4 className="mt-7 text-sm font-bold uppercase tracking-[0.14em]">Concept scope</h4>
          <ul className="mt-3 space-y-3">
            {project.scope.map((item) => (
              <li key={item} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-l-2 border-gold-400 bg-concrete-50 p-4 text-sm leading-relaxed">
            Illustrative concept for demonstration only. This is not a completed project, and the photograph is
            representative stock imagery.
          </p>
          <button type="button" className="btn btn-navy mt-7 w-full sm:w-auto" onClick={() => { close(); onEnquire(project.enquiry); }}>
            Discuss a Similar Project <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
