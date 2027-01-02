// Confere o site. Uso: npm run check (depois de npm run generate, para conferir também os links)
// Acusa: número, cor ou tempo solto fora de tokens.css, corte de tela fora da lista, token que não existe ou sobra, trabalho sem texto ou imagem, link, âncora ou imagem que não existe.
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const all = (dir, ext) => readdirSync(dir, { recursive: true }).filter(f => f.endsWith(ext)).map(f => `${dir}/${f}`)
const bare = css => css.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
const problems = []

// 1. O CSS só usa os tokens
const CUTS = ['width<700px', 'width>=700px', 'width<1000px', 'width>=1000px', 'height<600px', 'height<880px', 'orientation:portrait', 'orientation:landscape', 'hover:hover', 'pointer:coarse', 'prefers-reduced-motion:reduce', 'prefers-reduced-motion:no-preference', 'prefers-reduced-transparency:reduce']
const TOKENS = 'app/assets/css/tokens.css', sheets = [TOKENS, 'app/assets/css/page.css', 'app/assets/css/inner.css'], css = Object.fromEntries(sheets.map(f => [f, bare(read(f))]))
const markup = [...all('app', '.vue'), ...all('public/js', '.js')], rest = markup.map(read).join('\n'), styles = Object.values(css).join('\n')
for (const f of sheets) css[f].split('\n').forEach((line, i) => {
  const say = text => problems.push(`${f}:${i + 1}  ${text}`)
  for (const [, query] of line.matchAll(/@media\s*([^{]*)/g)) for (const [, cut] of query.matchAll(/\(([^)]*)\)/g)) if (!CUTS.includes(cut.replace(/\s/g, ''))) say(`corte de tela fora da lista: (${cut})`)
  if (f === TOKENS) return
  const plain = line.replace(/@(media|supports)[^{]*/g, '')
  for (const [found, n, unit] of plain.matchAll(/(?<![\w-])(\d*\.?\d+)(px|rem|vw|vh|dvh)\b/g)) if (!(unit === 'px' && +n <= 2)) say(`número solto: ${found}`) // fio, anel de foco e empurrão de 1 ou 2 px podem
  for (const [found] of plain.matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi)) say(`cor solta: ${found}`)
  for (const [found, n] of plain.matchAll(/(?<![\w-])(\d*\.?\d+)ms\b/g)) if (+n !== 80) say(`tempo solto: ${found}`)
})
for (const f of markup) for (const [, cut] of read(f).matchAll(/media="\(([^)]*)\)"/g)) if (!CUTS.includes(cut)) problems.push(`${f}  corte de tela fora da lista: (${cut})`)
const made = new Set([...(styles + rest).matchAll(/(--[\w-]+)(?=\s*:|')/g)].map(m => m[1])), used = new Set([...(styles + rest).matchAll(/(?:var\(|token\(')(--[\w-]+)/g)].map(m => m[1]))
for (const t of used) if (!made.has(t)) problems.push(`token que não existe: ${t}`)
for (const [, t] of css[TOKENS].matchAll(/(--[\w-]+)\s*:/g)) if (!used.has(t)) problems.push(`token sem uso: ${t}`)

// 2. Trabalhos: texto e imagem de cada um
for (const w of JSON.parse(read('app/data/works.json'))) {
  const shots = ['wide-1', 'wide-2', 'phone-1', 'phone-2']
  const missing = ['slug', 'name', 'type', 'domain', 'url', 'why', 'summary', 'title', 'text'].filter(k => !w[k]?.length)
  for (const k of ['example', 'featured']) if (typeof w[k] !== 'boolean') missing.push(k)
  if (!w.talk?.mine || !w.talk?.reply) missing.push('talk')
  missing.push(...shots.filter(s => !w.shots?.[s]?.alt || !w.shots[s].text).map(s => `legenda ${s}`))
  missing.push(...[`${w.slug}-1440`, `${w.slug}-660`, `${w.slug}-416`, `${w.slug}/cover`, `${w.slug}/print`, ...shots.map(s => `${w.slug}/${s}`)].map(f => `public/img/works/${f}.avif`).filter(f => !existsSync(f)))
  if (missing.length) problems.push(`trabalho ${w.slug} sem: ${missing.join(', ')}`)
}

// 3. Links, âncoras e arquivos do site pronto
const OUT = '.output/public'
if (!existsSync(`${OUT}/index.html`)) console.log('Site ainda não gerado: links não conferidos.')
else for (const page of all(OUT, '.html')) {
  const html = read(page)
  for (const [, url] of html.matchAll(/(?:href|src|poster|srcset)="([/#][^"]*)"/g)) {
    const [path, hash] = url.split('#'), file = path ? [`${OUT}${path}`, `${OUT}${path}.html`, `${OUT}${path}index.html`].find(f => /\.\w+$/.test(f) && existsSync(f)) : page
    if (!file) problems.push(`${page}: não existe ${url}`)
    else if (hash && !read(file).includes(`id="${hash}"`)) problems.push(`${page}: não existe a âncora ${url}`)
  }
}

console.log(problems.join('\n') || 'Tudo certo.')
process.exit(problems.length ? 1 : 0)
