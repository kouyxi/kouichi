# kouichi.com.br

Portfólio do Kouichi Studio. Nuxt 4 monta as páginas em HTML e sai de cena: nada de Vue no navegador, só os arquivos pequenos de `public/js`.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # gera .output/public e passa a trava
npm run preview    # mostra o gerado em http://localhost:8090, como o Cloudflare mostra
                   # no celular, no mesmo Wi-Fi: HOST=0.0.0.0 npm run preview
npm run check      # confere os tokens, os trabalhos, os links e as imagens
```

O código usa inglês em arquivo, classe, ID e variável. Texto do site, comentário e endereço (`/trabalhos`, `/sobre`) ficam em português.

## Onde mexer

| O quê | Onde |
|---|---|
| Trabalhos | `app/data/works.json` |
| Etapas, perguntas e textos do Processo | `app/data/process.ts` |
| Contatos, menu, preço para o Google, o que falta para publicar | `app/data/site.ts` |
| Páginas | `app/pages/` |
| Cabeçalho, rodapé, menu e scripts de toda página | `app/components/SitePage.vue` |
| Peças (cartão, conversa, logo, ícone) | `app/components/` |
| Cor, letra, espaço, canto e tempo | `app/assets/css/tokens.css`, o único lugar com número solto |
| Base, cabeçalho, rodapé, Início e Sobre | `app/assets/css/page.css` |
| As outras páginas | `app/assets/css/inner.css` |
| O que se mexe na tela | `public/js/` (`page.js` e `passage.js` vão em todas) |
| Imagens | `public/img/` |

## Pôr um trabalho

`works.json` começa vazio: a inicial não mostra a seção, e Trabalhos diz que não há nenhum e fica fora do Google. Com o primeiro trabalho, tudo isso volta sem mexer em página.

1. Imagens em `public/img/works`, em AVIF. Largas, 1600x1000: `<slug>/cover`, `<slug>/wide-1`, `<slug>/wide-2`. De celular, 462x1000: `<slug>/phone-1`, `<slug>/phone-2`. Miniatura, 960x600: `<slug>/print`. Cartão: `<slug>-660` (celular) e `<slug>-1440` (largo) ou `<slug>-416` (estreito). `npm run check` diz quais faltam.
2. Uma entrada em `works.json`, com os campos de `app/data/works.ts`. Trabalho real leva `"example": false`.
3. A ordem do arquivo é a ordem das páginas. `"featured": true` põe na inicial.

## Trava de publicação

`pending`, em `app/data/site.ts`, lista o que não pode ir ao ar. Cada trabalho com `"example": true` entra nela. Com algum item, as páginas saem com `noindex` e `scripts/guard.mjs` faz o build falhar no Cloudflare, então o site que está no ar continua como está.

## Publicar

Cloudflare Pages: build `npm run build`, saída `.output/public`, Node 22. Publicar é `git push origin main`, e só o dono decide.

## Medição

`public/js/consent.js`: GA4 e Clarity, só depois do "Pode medir" e só em `kouichi.com.br`. Eventos `whatsapp_click` (`wa_final`, `wa_rodape`, `wa_trabalhos`, `wa_processo`, `wa_contato`, `wa_form`, `wa_privacidade`), `email_click` e `scroll_depth`. O link de prospecção `?nome=Nome+Do+Negócio` põe o nome na mensagem do WhatsApp.

## TODO

- [ ] Primeiro trabalho na vitrine
- [ ] Marcar `whatsapp_click` como conversão no GA4
- [ ] Verificar o domínio no Search Console e enviar o `sitemap.xml`
- [ ] Google Business Profile
- [ ] DNS no Cloudflare: TXT `v=spf1 -all` em `kouichi.com.br` e `v=DMARC1; p=reject` em `_dmarc`
- [ ] Prova social real, com autorização
- [ ] Desligar o Cloudflare Web Analytics, que soma 2 requests; o GA4 e o Clarity já medem
