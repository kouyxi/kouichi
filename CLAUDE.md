# kouichi.com.br

Site do Kouichi Studio: Nuxt 4 com saída estática, sem Vue no navegador, servido pelo Cloudflare Pages. Estrutura e comandos no `README.md`. Publicar = `git push origin main`; só o dono decide.

**Texto e dado moram em `app/data/`, não dentro da página.** Classe, ID, variável e nome de arquivo em inglês (pedido dele, 29/12/2026); texto, comentário e endereço em português. Depois de mudar: `npm run generate` e `npm run check`. JavaScript de tela em `public/js/`, puro.

**As regras de negócio não moram aqui, moram no vault** (Obsidian), pasta `02 - Wealth Φ/Kouichi Studio/`. Vault: `~/4prndz/luv[sic]` no laptop, `~/luv[sic]` no desktop. Antes de mudar preço, prazo, ajustes, garantia, oferta ou texto de venda, leia lá e mantenha os dois iguais:

- `Offer & Pricing.md`: preços e o que cada pacote inclui
- `Prospecção — Playbook.md`: mensagens, objeções, link `?nome=`
- `Contrato e Recebimento.md`: rodadas de ajuste, prazos, pagamento
- `Website — Tech & Content.md`: estrutura do site
- `Kouichi Studio.md`: índice e estado atual

Se o código e o vault discordarem, o vault vence; avise antes de mudar. Nunca invente cliente, número, prazo, garantia ou depoimento. Copy em PT-BR, sem travessão.

**Trabalhos da vitrine (decidido por ele, 02/01/2027):** vazia até ele escolher o que entra. Não pôr projeto fictício, estudo, site de terceiro nem site dele por conta própria, e não escrever "em breve". Trabalho com `example: true` só na prévia local: `pending` em `app/data/site.ts` segura a publicação.

Preço está só no JSON-LD (`business` em `app/data/site.ts`): mudou a oferta, mude lá.

O repositório é público: `identidade/` e `ESTADO.md` ficam só no computador (`.gitignore`).
