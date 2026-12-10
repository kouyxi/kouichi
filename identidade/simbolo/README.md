# Símbolo Kouichi: Órbita, decidido em 08/12/2026

- `kouichi-orbita.svg`: o símbolo. Dois anéis elípticos em X (±45°), trançados (cada um passa uma vez por cima do outro), centro vazio.
- `kouichi-orbita-pequeno.svg`: para 32 px ou menos (favicon). Sem trama e com disco mais grosso; a trama vira borrão nesses tamanhos.
- `orbita.py`: gera os dois (Python + skia-pathops). Parâmetros, em unidades de 200 de largura:
  - símbolo: fora rx 100 / ry 40, vão rx 72 / ry 31, folga da trama 6;
  - pequeno: fora rx 100 / ry 44, vão rx 66 / ry 30, sem trama.
- Regra: só elipses e arcos, nada de curva livre. O que pode variar é a abertura das órbitas (mais fechada = mais estrela, mais aberta = planeta); o X e a trama não mudam.
- O que saiu antes (Gomo deslocado, 06/12) está em `arquivo-gomo/`: peças soltas, parecia bugado e ilegível em 16 px.

## Nome (decidido 06/12/2026)

`kouichi-nome.svg`: "Kouichi" em Mona Sans, largura 118, peso 520, espaçamento -0,03em, caixa normal, em contornos com o kerning da fonte (harfbuzz). Usar sempre o desenho, nunca digitar.
- Padrão: símbolo e nome separados (símbolo no avatar e posts, nome no topo do site e no texto).
- Juntos: símbolo no meio, como cola: "Kouichi [Órbita] Studio", "Kouichi [Órbita] Cliente" nos casos.
- Com o nome, o símbolo tem 1,15× a altura da versal e o mesmo respiro (0,32 da versal) dos dois lados.
- Chapado em tinta #091113 ou base #F5FBFD; mínimo 13 px.
- Saiu: o "o" cortado (virou piada interna), caixa alta larga (sigla de empresa, briga com o nome do cliente na co-marca).
