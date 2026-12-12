import { revalidatePath } from 'next/cache'

/* The site's pages (the home page, /privacy and /terms) are static HTML,
   and all of them show the header and footer. Saving anything they show
   rebuilds every one of them in the background, so the next visitor gets
   the new copy without a deploy. Seeding passes context.skipRevalidate: it
   runs at start-up, outside any request, where there is nothing to
   revalidate yet. */
export function revalidateSite(context: Record<string, unknown> | undefined) {
  if (context?.skipRevalidate) return
  try {
    revalidatePath('/', 'layout')
  } catch {
    /* outside a Next.js request (a CLI script); nothing is cached there */
  }
}
