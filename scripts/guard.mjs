// Trava de publicação. Enquanto houver trabalho de exemplo (app/data/site.ts, "pending"), as páginas saem marcadas com do-not-publish.
// No computador só avisa; no Cloudflare o build falha e o site que está no ar continua no ar.
import { readFileSync, readdirSync } from 'node:fs'

const OUT = '.output/public'
const pages = readdirSync(OUT, { recursive: true }).filter(f => f.endsWith('.html'))
const problems = []
for (const page of pages) {
  const html = readFileSync(`${OUT}/${page}`, 'utf8')
  const mark = html.match(/name="do-not-publish" content="([^"]*)"/)?.[1]
  if (mark) problems.push(...mark.split('; ').filter(p => !problems.includes(p)))
  if (!/<main id="main"/.test(html)) problems.push(`${page} saiu sem conteúdo`)
}
if (!pages.includes('index.html') || !pages.includes('404.html')) problems.push('faltou index.html ou 404.html')

if (problems.length) {
  console.error(`\nNÃO PUBLICAR:\n${problems.map(p => `  - ${p}`).join('\n')}\n`)
  if (process.env.CF_PAGES || process.env.WORKERS_CI || process.env.CI) process.exit(1)
}
console.log(`ok: ${pages.length} páginas em ${OUT}`)
