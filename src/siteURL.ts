/* The site's public address, for the few things that must be absolute: the
   share picture's link and the page's canonical URL. On Vercel, the
   production domain (the custom domain once one is added), which Vercel
   provides; on another host, NEXT_PUBLIC_SERVER_URL; otherwise localhost.
   Read when the page is built. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteURL = vercel ? `https://${vercel}` : process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
