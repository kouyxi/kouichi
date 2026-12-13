# footer-fix: copy nova + marcas dele (Orbi, peao, Goiania)
import re
_new = ('<div><p class="p1 center">Kouichi Studio</p><p class="p1 center">Uma pessoa só, do começo ao fim</p><p class="p1 center">Você fala direto comigo</p><p class="p1 center">Goiânia, GO</p></div><div class="graph-figure"><svg viewBox="0 0 24 24" role="img" aria-label="Órbi"><ellipse cx="12" cy="12" rx="10.5" ry="3.9" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10.5" ry="3.9" transform="rotate(-45 12 12)"/></svg><svg viewBox="0 0 24 24" role="img" aria-label="Peão de xadrez"><circle cx="12" cy="6.5" r="3.2"/><path d="M9.2 11.4h5.6M10 11.4c0 3.6-1.8 4.6-2.2 7.6h8.4c-.4-3-2.2-4-2.2-7.6M6.2 21h11.6"/></svg><svg viewBox="0 0 24 24" role="img" aria-label="Tecla do estúdio"><rect x="3" y="3.5" width="18" height="17" rx="5"/><rect x="6.8" y="6.8" width="10.4" height="8.4" rx="2.8"/></svg></div>')
_pat = re.compile(r'<div><p class="p1 center">Kouichi Studio</p>.*?</div>\s*<div class="graph-figure">.*?</div>', re.S)
assert _pat.search(footer), 'bloco do rodape nao encontrado'
footer = _pat.sub(lambda m: _new, footer, count=1)
