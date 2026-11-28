import { ClipboardCheck, HardHat, MessagesSquare, PencilRuler } from 'lucide-react';

export const stages = [
  {
    title: 'Consultation & Planning',
    icon: MessagesSquare,
    text: 'Understanding client objectives, requirements and project scope.',
    outputs: ['Project brief', 'Site review', 'Initial programme'],
    detail: 'We begin by listening. The aim is a shared, written understanding of what the project must achieve, the conditions of the site and the constraints that will shape it.',
    activities: ['Discuss goals, budget expectations and priorities', 'Visit and review the proposed site', 'Identify surveys, investigations and approvals likely to be needed', 'Outline scope, risks and a first programme'],
    yourRole: 'Share your objectives, any existing drawings or surveys, and who will make decisions.',
    checkpoint: 'The project brief and scope are agreed before design begins.',
  },
  {
    title: 'Design & Engineering',
    icon: PencilRuler,
    text: 'Developing technical solutions and project plans.',
    outputs: ['Design drawings', 'Structural analysis', 'Cost planning'],
    detail: 'Options are developed and compared, then the preferred solution is engineered in detail. Cost and buildability are considered alongside the design, not after it.',
    activities: ['Develop and compare design options', 'Carry out engineering analysis and calculations', 'Coordinate structure, civil works and building services', 'Prepare drawings, specifications and cost information'],
    yourRole: 'Review the options, give feedback and approve the preferred direction.',
    checkpoint: 'Coordinated drawings are reviewed and approved before construction.',
  },
  {
    title: 'Construction & Execution',
    icon: HardHat,
    text: 'Coordinating construction activities with attention to quality and safety.',
    outputs: ['Site supervision', 'Safety management', 'Progress reporting'],
    detail: 'The plan moves to site. Work is sequenced, supervised and inspected, and progress is reported so that changes and risks are handled openly.',
    activities: ['Mobilise and set out the site', 'Coordinate trades, plant and material deliveries', 'Inspect and test work at agreed hold points', 'Report progress, changes and safety matters'],
    yourRole: 'Attend progress reviews and decide promptly on any proposed changes.',
    checkpoint: 'Critical work is inspected before it is covered or built upon.',
  },
  {
    title: 'Inspection & Handover',
    icon: ClipboardCheck,
    text: 'Reviewing completed work and preparing for project handover.',
    outputs: ['Final inspection', 'Snag resolution', 'Handover documents'],
    detail: 'Completed work is checked against the drawings and specification. Outstanding items are recorded, resolved and confirmed before the project is handed over.',
    activities: ['Walk through and inspect the completed work', 'Record and resolve outstanding items', 'Compile as-built and maintenance information', 'Hand over with a clear summary of next steps'],
    yourRole: 'Join the final inspection and raise anything that needs attention.',
    checkpoint: 'Outstanding items are closed or clearly recorded at handover.',
  },
];
