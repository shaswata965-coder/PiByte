/* A small mark beside a client's name, chosen from the name itself so the
   same name always gets the same mark. The clients on the page are
   placeholders (README.md, "Before launch"); replace these with their real
   logos once you may show them. */
const SHAPES = [
  'M12 2 22 12 12 22 2 12Z',
  'M3 3h8v8H3zM13 13h8v8h-8z',
  'M12 2a10 10 0 1 0 10 10H12z',
  'M12 3 22 20H2z',
  'M3 4h18v4H3zM3 10h12v4H3zM3 16h6v4H3z',
  'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
  'M3 12a9 9 0 0 1 18 0zM3 14h18v7H3z',
  'M4 3h6v18H4zM14 3l6 9-6 9z',
]

/* FNV-1a with a final mix. The seed is one under which the eight sample
   names all get different marks. */
function hash(s: string) {
  let x = 282
  for (const c of s) {
    x ^= c.charCodeAt(0)
    x = Math.imul(x, 16777619) >>> 0
  }
  x ^= x >>> 15
  x = Math.imul(x, 0x2c1b3c6d) >>> 0
  x ^= x >>> 12
  return x >>> 0
}

export function Glyph({ name }: { name: string }) {
  const h = hash(name)
  return (
    <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
      <path d={SHAPES[h % SHAPES.length]} fillRule="evenodd" />
    </svg>
  )
}
