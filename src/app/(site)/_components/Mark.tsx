/* The PiByte mark: a π drawn in single strokes, a bar and two legs, the
   right one turning out at its foot. The opening draws the same three
   strokes at large size, with a node at each end (Intro.tsx). */
export const MARK_PATH = 'M4 7.5h16M9.5 7.5v12M15 7.5v9c0 1.8.9 2.6 2.6 2.6'

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d={MARK_PATH} />
    </svg>
  )
}
