import { SITE, indexed } from '../../app/data/site'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map(path => `  <url><loc>${SITE}${path}</loc></url>\n`).join('')}</urlset>\n`
})
