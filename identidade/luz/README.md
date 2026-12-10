# A luz da Órbita (10/12/2026)

Fundos do hero v8: o vidro da Órbita fica fora do quadro, só os anéis de luz
projetados na parede. Gerados no ChatGPT a partir de `ref-E1.png` (símbolo E1
esticado, feito com `geo2.py` + `geo.py`, skia-pathops). A noite foi feita
editando a manhã, para manter a mesma forma e posição.

Encode para o site (`public/img/luz/`), 1672 e 900 de largura:

    magick manha.png -resize 900x manha-900.png
    magick manha-900.png -quality 80 manha-900.webp
    avifenc -q 55 -s 4 manha-900.png manha-900.avif
