import { ClipboardCheck, HardHat, MessagesSquare, PencilRuler } from 'lucide-react';

export const stages = [
  {
    title: 'Consultation & Planning',
    icon: MessagesSquare,
    text: 'Understanding client objectives, requirements and project scope.',
    outputs: ['Project brief', 'Site review', 'Initial programme'],
  },
  {
    title: 'Design & Engineering',
    icon: PencilRuler,
    text: 'Developing technical solutions and project plans.',
    outputs: ['Design drawings', 'Structural analysis', 'Cost planning'],
  },
  {
    title: 'Construction & Execution',
    icon: HardHat,
    text: 'Coordinating construction activities with attention to quality and safety.',
    outputs: ['Site supervision', 'Safety management', 'Progress reporting'],
  },
  {
    title: 'Inspection & Handover',
    icon: ClipboardCheck,
    text: 'Reviewing completed work and preparing for project handover.',
    outputs: ['Final inspection', 'Snag resolution', 'Handover documents'],
  },
];
