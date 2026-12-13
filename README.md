# kouichi.com.br

Site do Kouichi Studio (v10): HTML estático, sem framework. 6 páginas: `index`, `about` e 4 estudos (`estudo-padaria`, `-clinica`, `-barbearia`, `-hortifruti`).

## Estrutura

| Pasta | O que é |
|---|---|
| `fonte/` | Onde se edita. `build.py` monta o HTML; `base/` (página-base, JS e imagens), `v10/` (trechos, CSS, JS e imagens do v10), `icones/` (paths SVG), `extras.js` (métricas e `?nome=`). |
| `site/` | Saída do `build.py`. Commitada. Não editar à mão. |
| `public/` | Extras copiados como estão: `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `privacidade.html`. |
| `scripts/build.mjs` | Node puro: junta `site/` e `public/` em `.output/public`. |

## Editar e gerar

```bash
python3 fonte/build.py   # fonte/ -> site/
npm run generate         # site/ + public/ -> .output/public
python3 -m http.server -d .output/public 8000   # conferir
```

Sempre commite `fonte/` e `site/` juntos. O Cloudflare só roda o `npm run build` (igual ao `generate`); ele não roda o Python.

## O que o build acrescenta (em `build.py`, função `pos`)

- canonical, `og:url` e `og:image` absolutos;
- JSON-LD `ProfessionalService` só na `/` (oferta: site até 5 páginas, R$ 300 para os 4 primeiros clientes, depois R$ 600);
- `data-track` por posição nos botões de WhatsApp: `wa_header`, `wa_hero`, `wa_como`, `wa_estudo`, `wa_sobre`, `wa_final`;
- `js/extras.js`: GA4 (`G-FSXL9WXYXS`) e Clarity (`xoelmjczir`) depois do `load` e só em `kouichi.com.br`; eventos `whatsapp_click`, `email_click`, `scroll_depth`; e o link de prospecção `?nome=Nome+Do+Negócio`, que põe o nome do lead na mensagem dos botões de WhatsApp.

## Publicar

Cloudflare Pages: build `npm run build` (configurado no painel), saída `.output/public`. O log de 12/12 mostra Node 22.
Publicar = `git push origin main` (decisão do dono).

## Fora do ar desde o v10

Rotas `/lab`, `/dentista`, `/clinica` e `/site-invadido` redirecionam para `/` (`public/_redirects`). O serviço de limpeza de site invadido e o exemplo ao vivo com o nome do lead saíram. O histórico guarda o Nuxt (`git show 1f30bda:app/...`).

## Depende de você, fora do código

- [ ] Marcar `whatsapp_click` como conversão no GA4
- [ ] Verificar o domínio no Search Console e enviar o `sitemap.xml`
- [ ] Google Business Profile
- [ ] DNS no Cloudflare: TXT `v=spf1 -all` em `kouichi.com.br` e `v=DMARC1; p=reject` em `_dmarc`
- [ ] Prova social real (depoimento com autorização): continua a maior lacuna
- [ ] O Cloudflare Web Analytics soma 2 requests; pode desligar, o GA4 e o Clarity já medem
