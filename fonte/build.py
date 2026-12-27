import json, os, re, shutil, sys
# Gera o site estatico em site/ a partir de fonte/. Uso: python3 fonte/build.py
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = f'{R}/fonte'
SRC, OUT, V, IC = f'{F}/base', f'{R}/site', f'{F}/v10', f'{F}/icones'
OUT = os.environ.get('KOUT', OUT)  # saida alternativa (testes)
d = lambda n: open(f'{IC}/{n}.d').read()
rd = lambda p: open(p, encoding='utf-8').read()

h = rd(f'{SRC}/index.html')
head = h[:h.index('<style>')].replace('</title>', '</title>\n<link rel="icon" href="img/favicon.png">', 1)
css = h[h.index('<style>') + 7:h.index('</style>')]
top = h[h.index('</style>') + 8:h.index('<main class="main">')]
main_idx = h[h.index('<main class="main">') + 19:h.index('</main>')]
footer = h[h.index('<footer'):h.index('</footer>') + 9]
js = h[h.rindex('<script>') + 8:h.rindex('</script>')]
# chat "Pergunte ao K" removido (codigo morto, guardava preco antigo): html, css e js
def corta(t, a, b, incl=False):
    i = t.index(a); j = t.index(b, i); return t[:i] + t[j + (len(b) if incl else 0):]
top = corta(top, '<div class="chat" data-chat-wrap', '<div class="music">')
css = corta(css, '/* ===== painel "Pergunte ao K"', '/* ===== responsivo')
css = css.replace(' .chat-menu{width:100%}\n', '')
js = corta(js, '/* Pergunte ao K', '/* menu do celular */')
libs = ''.join(re.findall(r'<script src="[^"]+"></script>\n', h))

# contatos do Kouichi (dados dele, só nos links do site)
CONTATO = {'Instagram': 'https://www.instagram.com/kouyxi/', 'E-mail': 'mailto:victorkouichi40@gmail.com',
           'WhatsApp': 'https://wa.me/5562981277721'}
WA_PREVIA = 'https://wa.me/5562981277721?text=Oi%2C%20Kouichi%21%20Quero%20ver%20uma%20pr%C3%A9via%20do%20site%20do%20meu%20neg%C3%B3cio.'

def sub(s, a, b):
    assert s.count(a) == 1, a[:60]
    return s.replace(a, b)

# nav: 4 páginas como a astapable (Work, Live Apps, Playground, About)
top = sub(top, '<a class="logo-button" href="#"', '<a class="logo-button" href="index.html"')
# logo 12/12: Kouichi fixo + traço caqui (o 一 / o _) + palavra que se digita
top = sub(top, '<p class="tag large">Estúdio web</p>', '')
# player 12/12: mesma essência (pílula preta, acorde do navegador), mas legível: botão grande, rótulo claro, barras que dançam ao tocar
_a = top.index('<div class="howler-player" id="player"'); _b = top.index('</div>\n</div>', _a) + 6
top = top[:_a] + """<div class="howler-player" id="player" data-status="not-playing">
    <button class="pl-btn" type="button" id="play" aria-label="Tocar som ambiente" aria-pressed="false">
      <svg class="pl-play" viewBox="0 0 10 10"><path d="M2.2 1l7 4-7 4z"/></svg>
      <svg class="pl-pause" viewBox="0 0 10 10"><rect x="1.6" y="1" width="2.4" height="8" rx=".5"/><rect x="6" y="1" width="2.4" height="8" rx=".5"/></svg>
    </button>
    <div class="pl-txt"><p class="pl-k" id="pst">Som ambiente</p><p class="pl-t">Vibing com K</p></div>
    <span class="pl-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  </div>""" + top[_b:]
js = sub(js, 'st.textContent=on?"Tocando":"Pausado"', 'st.textContent=on?"Tocando agora":"Som ambiente"')
# hero 12/12: título escolhido no debate dos redatores (finalista 1)
top = sub(top, '<p class="logo-text">Kouichi Studio</p>', '<img class="logo-key" data-logo-key src="img/tecla.webp" alt="" width="160" height="160"><p class="logo-text">Kouichi Studio</p>')
top = sub(top, '<p class="logo-text">Kouichi Studio</p>', '<p class="logo-text" aria-hidden="true">Kouichi<span class="logo-bar"></span><span class="logo-word" data-logo-word>Studio</span></p>')
top = sub(top, '<a class="logo-button" href="index.html"', '<a class="logo-button" href="index.html" aria-label="Kouichi Studio, início"')
top = sub(top, 'aria-label="Kouichi Studio, início" data-sound-click', 'aria-label="Kouichi Studio, início" data-logo-switch')
top = sub(top, top[top.index('<ul class="nav-list">'):top.index('</ul>') + 5], '''<ul class="nav-list">
    <li><a class="nav-btn a" href="index.html#work" data-sound-click data-scramble-hover="link"><span class="p1" data-scramble-hover="target">Estudos</span></a></li>
    <li><a class="nav-btn b" href="index.html#como" data-sound-click data-scramble-hover="link"><span class="p1" data-scramble-hover="target">Como eu começo</span></a></li>
    <li><a class="nav-btn c" href="about.html" data-sound-click data-scramble-hover="link"><span class="p1" data-scramble-hover="target">Sobre</span></a></li>
  </ul>''')
top = sub(top, top[top.index('<div class="mnav-group">'):top.index('</div>', top.index('<div class="mnav-group">')) + 6],
    '<div class="mnav-group"><p class="p2">Páginas do Kouichi</p><a href="index.html" data-nav-close>Início</a><a href="index.html#work" data-nav-close>Estudos</a>'
    '<a href="index.html#como" data-nav-close>Como eu começo</a><a href="about.html" data-nav-close>Sobre</a><a href="#footer" data-nav-close>Contato</a></div>')

# header, lado direito (12/12, versão A): Instagram + e-mail, botão de prévia (WhatsApp pendente; leva ao rodapé)
_a = top.index('<a class="icon-btn" href="#" aria-label="Instagram"'); _b = top.index('<button class="ham"')
top = top[:_a] + '''<a class="icon-btn" href="#" aria-label="Instagram" data-sound-click><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg></a>
    <a class="icon-btn" href="#" aria-label="E-mail" data-sound-click><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m21.5 7.5-8.47 5.4a1.94 1.94 0 0 1-2.06 0L2.5 7.5"/></svg></a>
    <span class="divider-vrt"></span>
    <a class="ai-btn cta-prev" href="https://wa.me/5562981277721?text=Oi%2C%20Kouichi%21%20Quero%20te%20contar%20do%20meu%20neg%C3%B3cio." target="_blank" rel="noopener" data-cta-prev data-sound-click data-scramble-hover="link"><span class="ai-labels"><span><span data-scramble-hover="target">Contar</span><span class="cta-x"> do meu negócio</span></span></span><span class="cta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>
    ''' + top[_b:]

# tocador no rodapé (26/12): só volta a ficar fixo enquanto toca, para dar para pausar de qualquer lugar
_i = top.index('<div class="music">'); _f = top.index('</div>\n</div>', _i) + 13
musica = top[_i:_f]; top = top[:_i] + top[_f:]
footer = sub(footer, '    <div></div>\n  </section>', '    ' + musica + '\n  </section>')

# rodapé: marcas entre os créditos e a hora (graph-figure da astapable)
mk = lambda n, t: f'<svg viewBox="0 0 24 24" role="img" aria-label="{t}"><path d="{d(n)}"/></svg>'
fig = '<div class="graph-figure">' + mk('laravel', 'Laravel') + mk('nuxt', 'Nuxt') + mk('pix', 'Pix') + mk('whatsapp', 'WhatsApp') + '</div>\n      '
footer = sub(footer, '<p class="current-time"', fig + '<p class="current-time"')
footer = sub(footer, 'v.9. Atualizado', 'Atualizado')
# 26/12: identificação de quem vende e link de privacidade (Decreto 7.962); o texto da data muda aqui
footer = re.sub(r'<div class="footnote-wrapper"><p class="p2">Atualizado [^<]*</p></div>', '<div class="footnote-wrapper legal"><p class="p2">Victor Kouichi Ramos Kodama</p><p class="p2">CNPJ 70.297.838/0001-74</p><p class="p2"><a href="/privacidade">Privacidade</a></p><p class="p2">Atualizado 26/12/2026</p></div>', footer, count=1)
assert 'legal' in footer
# topo: código na tela + fachadas voando até ela
main_idx = sub(main_idx, '<div class="hero-video-wrapper"><img src="img/mesa.webp" alt="Mesa do estúdio em 3D" width="1024" height="1024">', '<div class="hero-video-wrapper" data-desk><img src="img/mesa.webp" alt="Mesa do estúdio em 3D" width="1024" height="1024">' + rd(f'{V}/desk.html'))
main_idx = sub(main_idx, '<div class="hero-video-wrapper" data-desk><img src="img/mesa.webp" alt="Mesa do estúdio em 3D" width="1024" height="1024">', '<div class="hero-video-wrapper" data-desk><video src="img/mesa-loop.mp4" poster="img/mesa-poster.jpg" width="720" height="720" muted loop playsinline preload="metadata" aria-label="Kouichi trabalhando na mesa do estúdio" data-desk-video></video>')  # loop do Google Flow (Veo), recortado 1:1
main_idx = sub(main_idx, '<h1 class="h1">Kouichi Studio</h1>', '<h1 class="h1">Primeiro você vê<br> o site pronto.<br> Depois decide se paga.</h1>')
main_idx = sub(main_idx, '<p class="hero-p">Faço sites para negócios de Goiânia, e cada um vem com um número para melhorar</p>', '<p class="hero-p">Prévia de graça, feita por uma pessoa só, aqui de Goiânia. Se gostar, cada site sai com um número para acompanhar.</p>')
# hero: botão principal logo abaixo do subtítulo (mesmo do header, maior)
main_idx = sub(main_idx, 'acompanhar.</p>\n    </header>', 'acompanhar.</p>\n      <a class="cta-prev hero-cta" href="WA_LINK" target="_blank" rel="noopener" data-sound-click data-scramble-hover="link"><span class="ai-labels"><span><span data-scramble-hover="target">Pedir prévia grátis</span></span></span><span class="cta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>\n    </header>')

# ferramentas (dock)
TOOLS = [('laravel', 'Laravel', '#FF2D20', '#fff'), ('nuxt', 'Nuxt', '#0B1F18', '#00DC82'), ('vuedotjs', 'Vue', '#1c1c1c', '#4FC08D'),
         ('php', 'PHP', '#777BB4', '#fff'), ('go', 'Go', '#00ADD8', '#fff'), ('figma', 'Figma', '#1c1c1c', '#fff'),
         ('github', 'GitHub', '#181717', '#fff'), ('claude', 'Claude', '#D97757', '#fff')]
tk = '\n'.join(f'''        <li class="toolkit-item"><span class="toolkit-item__link" role="img" aria-label="{t}"><span class="tk" style="background:{bg}"><svg viewBox="0 0 24 24" fill="{fg}"><path d="{d(n)}"/></svg></span></span><div class="toolkit-item__tooltip">{t}</div></li>''' for n, t, bg, fg in TOOLS)
about = rd(f'{V}/about-main.html').replace('@@TOOLKIT@@', tk).replace('@@GITHUB@@', f'<path d="{d("github")}"/>')
about = sub(about, '<div class="slide-type" style="background:var(--black);color:var(--off-white)"><b>Pão de<br>queijo e<br>café</b></div>', '')
about = sub(about, '<div class="about-figure"><img src="img/mesa.webp" alt="Desenho da mesa do estúdio" width="1024" height="1024"></div>', '<div class="about-figure" data-desk><img src="img/mesa.webp" alt="Mesa do estúdio" width="1024" height="1024">' + rd(f'{V}/desk.html').split('<img class="facade"')[0] + '</div>')
play = rd(f'{V}/play-main.html')

# estudos 12/12: cartões levam a uma página de case por projeto (molde astapable), esqueleto no lugar das imagens
exec(rd(f'{V}/estudos.py'))
_a = main_idx.index('<ul class="work-list">'); _b = main_idx.index('</ul>', _a) + 5
main_idx = main_idx[:_a] + indice() + main_idx[_b:]
CTA = re.search(r'<a class="cta-prev hero-cta".*?</a>', main_idx, re.S).group(0)
# rota B 12/12: "primeiro eu entendo o seu negócio"; o botão vira "Contar do meu negócio"
WA_CONTAR = 'https://wa.me/5562981277721?text=' + __import__('urllib.parse').parse.quote('Oi, Kouichi! Quero te contar do meu negócio.')
CTA = re.sub(r'href="[^"]*"', f'href="{WA_CONTAR}"', CTA, count=1).replace('Pedir prévia grátis', 'Contar do meu negócio')
main_idx = re.sub(r'<a class="cta-prev hero-cta".*?</a>', lambda m: CTA, main_idx, count=1, flags=re.S)
main_idx = sub(main_idx, 'Primeiro você vê<br> o site pronto.<br> Depois decide se paga.', 'Primeiro eu entendo<br> o seu negócio.<br> Depois desenho o site.')
main_idx = sub(main_idx, 'Se gostar, cada site sai com um número para acompanhar.', 'Ela nasce de como o seu negócio funciona. Você vê pronta e decide se paga.')
main_idx = re.sub(r'<p class="hero-p[^"]*"[^>]*>.*?</p>', lambda m: re.sub(r'>.*<', '>Sites para negócios de bairro em Goiânia. Você vê a prévia pronta, de graça, e só então decide se paga.<', m.group(0), flags=re.S), main_idx, count=1, flags=re.S)
_c = main_idx.index('<ul class="app-list">'); _d = main_idx.index('</ul>', _c) + 5
main_idx = main_idx[:_c] + rd(f'{V}/como-b.html').replace('{CTA}', CTA.replace('hero-cta', 'hero-cta foot-cta')) + main_idx[_d:]
main_idx = sub(main_idx, '/* Como funciona */', '/* Como eu começo */')
footer = sub(footer, '<p class="form-p first">Vamos falar do seu</p>', '<p class="form-p first">Me conta do seu</p>')
footer = sub(footer, '<p class="form-p">próximo</p>', '<p class="form-p">negócio</p>')
footer = sub(footer, 'data-scramble-words="site | cardápio | pedido | horário"', 'data-scramble-words="cliente | pedido | horário | balcão"')
footer = sub(footer, 'data-scramble-hold="1.5">site</div>', 'data-scramble-hold="1.5">cliente</div>')
footer = sub(footer, '<p class="p1 center">Estúdio web de uma pessoa</p><p class="p1 center">Laravel e Nuxt</p>', '<p class="p1 center">Um estúdio, uma pessoa</p><p class="p1 center">Primeiro escuto, depois desenho</p>')
footer = re.sub(r'<div class="double-btn-wrapper">.*?</div>', '<div class="double-btn-wrapper">' + CTA.replace('hero-cta', 'hero-cta foot-cta') + '</div><p class="foot-prazo">Respondo em até 1 dia útil</p>', footer, count=1, flags=re.S)
# ganchos por frente (um agente por arquivo): footer-fix.py mexe na variável footer
if os.path.exists(f'{V}/footer-fix.py'):
    exec(rd(f'{V}/footer-fix.py'))
os.makedirs(f'{OUT}/css', exist_ok=True)
os.makedirs(f'{OUT}/js', exist_ok=True)
shutil.copy(f'{F}/extras.js', f'{OUT}/js/extras.js')
for sd in ('js', 'img'):
    shutil.copytree(f'{SRC}/{sd}', f'{OUT}/{sd}', dirs_exist_ok=True)
if os.path.isdir(f'{V}/img'):
    shutil.copytree(f'{V}/img', f'{OUT}/img', dirs_exist_ok=True)
def hv(c):  # regras :hover de uma linha so valem onde ha hover (celular nao gruda)
    return re.sub(r'(?m)^([^\s@{}/][^{}\n]*:hover[^{}\n]*\{[^{}\n]*\})$', r'@media (hover:hover){\1}', c)
css = css.replace('--t11:.688rem', '--t11:.75rem')
js = js.replace('document.body.dataset.nav=document.body.dataset.nav==="active"?"not-active":"active"}', 'document.body.dataset.nav=document.body.dataset.nav==="active"?"not-active":"active";b.setAttribute("aria-expanded",document.body.dataset.nav==="active")}')
top = sub(top, '<button class="ham" type="button" data-nav-toggle aria-label="Menu">', '<button class="ham" type="button" data-nav-toggle aria-label="Menu" aria-expanded="false">')
open(f'{OUT}/css/site.css', 'w').write(hv(css.strip() + '\n' + rd(f'{V}/pages.css') + rd(f'{V}/desk.css') + ''.join(rd(f'{V}/{x}.css') for x in ('como', 'footer', 'logo', 'sobre', 'estudo', 'estudo-padaria', 'estudo-clinica', 'estudo-barbearia', 'estudo-hortifruti') if os.path.exists(f'{V}/{x}.css')) + rd(f'{V}/audit.css')))
open(f'{OUT}/js/site.js', 'w').write(js.strip() + '\n' + rd(f'{V}/pages.js') + rd(f'{V}/desk.js') + ''.join(rd(f'{V}/{x}.js') for x in ('como', 'sobre', 'estudo') if os.path.exists(f'{V}/{x}.js')))


# --- producao: URL absoluta, canonical, rotulos de clique, schema, metricas (extras.js) ---
SITE = 'https://kouichi.com.br'
LD = {'@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': f'{SITE}/#business',
      'name': 'Kouichi Studio', 'url': SITE, 'image': f'{SITE}/img/mesa-poster.jpg',
      'description': 'Sites de até 5 páginas para negócios de bairro em Goiânia. Prévia grátis antes de pagar. Estúdio de uma pessoa.',
      'telephone': '+5562981277721', 'email': 'victorkouichi40@gmail.com', 'areaServed': [{'@type': 'City', 'name': 'Goiânia'}, {'@type': 'State', 'name': 'Goiás'}],
      'address': {'@type': 'PostalAddress', 'addressLocality': 'Goiânia', 'addressRegion': 'GO', 'addressCountry': 'BR'},
      'founder': {'@type': 'Person', 'name': 'Victor Kouichi Ramos Kodama', 'alternateName': 'Kouichi'},
      'priceRange': 'R$ 300 a R$ 600', 'knowsLanguage': 'pt-BR',
      'contactPoint': {'@type': 'ContactPoint', 'contactType': 'sales', 'telephone': '+5562981277721', 'availableLanguage': 'pt-BR'},
      'hasOfferCatalog': {'@type': 'OfferCatalog', 'name': 'Serviços', 'itemListElement': [
          {'@type': 'Offer', 'price': '300', 'priceCurrency': 'BRL', 'description': 'Preço de começo para os 4 primeiros clientes; depois R$ 600',
           'itemOffered': {'@type': 'Service', 'name': 'Site de até 5 páginas'}}]}}
def pos(page, fn):
    url = SITE + ('/' if fn == 'index.html' else '/' + fn)
    page = page.replace('content="img/mesa-poster.jpg"', f'content="{SITE}/img/mesa-poster.jpg"')
    page = page.replace('<meta property="og:type"', f'<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">\n<meta name="twitter:card" content="summary">\n<meta property="og:type"', 1)
    if fn == 'index.html':
        page = page.replace('</head>', '<script type="application/ld+json">' + json.dumps(LD, ensure_ascii=False) + '</script>\n</head>', 1)
    # rotulo de posicao em cada botao de WhatsApp (o GA4 separa por caminho)
    foots = len(re.findall(r'<a [^>]*foot-cta[^>]*wa\.me|<a [^>]*wa\.me[^>]*foot-cta', page)); seen = [0]
    def tag(m):
        a = m.group(0)
        if 'wa.me' not in a or 'data-track' in a: return a
        if 'foot-cta' in a:
            seen[0] += 1; r = 'wa_final' if seen[0] == foots else 'wa_como'
        elif 'ep-cta' in a: r = 'wa_estudo'
        elif 'hero-cta' in a: r = 'wa_hero'
        elif 'cta-prev' in a: r = 'wa_header'
        else: r = 'wa_sobre'
        return a[:-1] + f' data-track="{r}">'
    page = re.sub(r'<a [^>]*>', tag, page)
    return page.replace('<script src="js/site.js"></script>', '<script src="js/site.js"></script>\n<script src="js/extras.js" defer></script>')

def page(fn, title, desc, main, cur, mc='main'):
    t = top.replace(f'href="{cur}" data-sound-click data-scramble-hover="link"', f'href="{cur}" aria-current="page" data-sound-click data-scramble-hover="link"') if cur else top
    hd = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', head)
    hd = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', hd)
    og = (f'<meta name="theme-color" content="#fbfbfb">\n<meta property="og:type" content="website">\n<meta property="og:locale" content="pt_BR">\n'
          f'<meta property="og:title" content="{title}">\n<meta property="og:description" content="{desc}">\n<meta property="og:image" content="img/mesa-poster.jpg">\n')
    hd = hd.replace('<link rel="preconnect"', og + '<link rel="preconnect"', 1)
    page = (hd + '<link rel="stylesheet" href="css/site.css">\n</head>' + t.split('</head>', 1)[1] +
        f'<main class="{mc}">' + main + '</main>\n\n' + footer + '\n\n' + libs + '<script src="js/site.js"></script>\n</body>\n</html>\n')
    page = page.replace('WA_LINK', WA_PREVIA).replace('img/mesa.webp', 'img/mesa-pessoa.jpg').replace('alt="Mesa do estúdio em 3D"', 'alt="Kouichi trabalhando na mesa do estúdio"')  # jpg: fundo bate exato com #fbfbfb
    for lab, url in CONTATO.items():
        page = page.replace(f'href="#" aria-label="{lab}"', f'href="{url}"' + (' target="_blank" rel="noopener"' if url.startswith('http') else '') + f' aria-label="{lab}"')
    page = page.replace(f'<main class="{mc}">', f'<main class="{mc}" id="conteudo" tabindex="-1">', 1)
    page = re.sub(r'(<body[^>]*>)', r'\1\n<a class="pular" href="#conteudo">Ir para o conteúdo</a>', page, count=1)
    page = pos(page, fn)
    open(f'{OUT}/{fn}', 'w').write(page)

assert '</head>' in top, 'head close not in top'
page('index.html', 'Kouichi Studio · Sites para negócios de bairro em Goiânia', 'Primeiro eu entendo o seu negócio, depois desenho o site. Prévia grátis antes de pagar. Estúdio de uma pessoa em Goiânia.', main_idx, None)
page('about.html', 'Sobre · Kouichi Studio', 'Quem faz os sites do Kouichi Studio, em Goiânia: preço, como é o trabalho e as ferramentas.', about, 'about.html')
pass  # playground fora do site (12/12)
#page('playground.html', 'Playground · Kouichi Studio', 'Estudos de sites para padaria, clínica, barbearia e hortifruti, feitos pelo Kouichi Studio.', play, 'playground.html')
for p in PROJ:
    page(f'estudo-{p["slug"]}.html', f'{p["nome"]} · Estudo · Kouichi Studio', p['h1'], (rd(f'{V}/caso-{p["slug"]}.html') if os.path.exists(f'{V}/caso-{p["slug"]}.html') else caso(p, CTA)), None, 'main case-page ep' if os.path.exists(f'{V}/caso-{p["slug"]}.html') else 'main case-page')
print('ok', sorted(os.listdir(OUT)))
