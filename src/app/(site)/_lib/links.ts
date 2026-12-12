/* A link as an editor writes it, for the home page: "#services" is a
   section there. On another page (the legal pages) the same link needs the
   home page's path in front, so it leads back: "/#services", and "#top"
   simply "/". Paths and full URLs are left as they are. */
export function to(href: string, onHome: boolean) {
  if (onHome || !href.startsWith('#')) return href
  return href === '#top' ? '/' : `/${href}`
}
