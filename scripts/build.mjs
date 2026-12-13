// Monta .output/public: o site gerado (site/) mais os extras (public/).
// O Cloudflare Pages roda npm run build (o painel está assim); generate é o mesmo. Sem dependências.
import { cpSync, rmSync, mkdirSync } from 'node:fs'
rmSync('.output', { recursive: true, force: true })
mkdirSync('.output/public', { recursive: true })
cpSync('site', '.output/public', { recursive: true })
cpSync('public', '.output/public', { recursive: true })
console.log('ok: .output/public')
