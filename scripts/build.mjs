// Monta o site: o gerado (site/) mais os extras (public/), em .output/public e em dist/.
// O Cloudflare Pages roda npm run build (o painel está assim); generate é o mesmo.
// Duas saídas porque a pasta de saída do painel pode ser qualquer uma das duas. Sem dependências.
import { cpSync, rmSync, mkdirSync } from 'node:fs'
for (const out of ['.output/public', 'dist']) {
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  cpSync('site', out, { recursive: true })
  cpSync('public', out, { recursive: true })
}
console.log('ok: .output/public e dist')
