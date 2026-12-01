import type { MetadataRoute } from 'next'

/* The page may be indexed; the CMS and its API may not. (Vercel already
   marks preview deployments noindex.) */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] },
  }
}
