/* The page's grounds, solved for contrast in light and dark by
   Demo-Wealthsimple/tools/solve-palette.mjs (css/tokens.css). An editor
   picks one by name; they cannot enter a colour that fails contrast. */
export const ROOMS = [
  { label: 'Spruce (deep blue-green)', value: 'spruce' },
  { label: 'Lichen (green-grey paper)', value: 'lichen' },
  { label: 'Petrol (muted mid-dark blue)', value: 'petrol' },
  { label: 'Olive (smoked olive)', value: 'olive' },
  { label: 'Oxblood (deep red-brown)', value: 'oxblood' },
  { label: 'Dawn (fog blue into wheat, gradient)', value: 'dawn' },
  { label: 'Fog (cool pale grey)', value: 'fog' },
  { label: 'Moss (pale lichen green)', value: 'moss' },
  { label: 'Peat (warm near-black)', value: 'peat' },
] as const

export type Room = (typeof ROOMS)[number]['value']

/* The five product pictures are drawn in code (src/app/(site)/_pictures).
   Each can be used by one product. Their names and figures are samples.
   The values are stored in the database, so they keep their first names
   ('assistant' is now the fine-tuning console). */
export const PICTURES = [
  { label: 'Models: a fine-tuning run, its loss curve and log', value: 'assistant' },
  { label: 'Evaluation: an evaluation report with its release gate', value: 'evaluation' },
  { label: 'Knowledge: a graph query and the path it found', value: 'knowledge' },
  { label: 'Learning: weekly updates on a slab, with the model registry', value: 'learning' },
  { label: 'Deployment: a 70B model on four GPUs, then a 3B one on one', value: 'deployment' },
] as const

export type Picture = (typeof PICTURES)[number]['value']
