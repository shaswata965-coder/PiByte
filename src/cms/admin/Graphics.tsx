import { Lockup, MarkShapes } from '../../app/(site)/_components/Logo'

/* The admin's own graphics (payload.config.ts, admin.components.graphics),
   in the brand's gold on black whichever theme the admin is in. */

const GOLD = '#FFDA88'

/* The sign-in page: the logo as in the brand file, on its black. */
export function AdminLogo() {
  return (
    <div className="pb-logo" style={{ color: GOLD }}>
      <Lockup />
    </div>
  )
}

/* The nav's home link: the browser tab's icon (src/app/icon.svg), the
   mark on a black tile, its lines thickened to read at 18px. */
export function AdminIcon() {
  return (
    <svg className="pb-icon" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#000" />
      <g transform="translate(-0.167 4.639) scale(0.02624)" color={GOLD}>
        <MarkShapes weight={2.97} />
      </g>
    </svg>
  )
}
