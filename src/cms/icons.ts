/* The small drawings an editor can put on a service or a piece of work
   (src/app/(site)/_components/icons.tsx). They are drawn in code in the
   page's colours, so they are chosen by name, not uploaded. */
export const ICONS = [
  { label: 'Model: a console with its loss curve', value: 'models' },
  { label: 'Recommendation: a person and the item picked for them', value: 'recommendation' },
  { label: 'Simulation: scenarios branching from today', value: 'simulation' },
  { label: 'Mathematics: a curve, its tangent and the optimum', value: 'mathematics' },
  { label: 'Knowledge: a graph of connected documents', value: 'knowledge' },
  { label: 'Deployment: a chip in your own environment', value: 'deployment' },
  { label: 'Evaluation: scores against a release gate', value: 'evaluation' },
  { label: 'Learning: a model kept up to date', value: 'learning' },
] as const

export type Icon = (typeof ICONS)[number]['value']
