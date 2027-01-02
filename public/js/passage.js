// A chegada numa página. Duas coisas: o título (e o que levou até ele) se decifra dos símbolos, como "engineer" na abertura; e, onde o navegador não sabe passar de uma página para outra
// (Firefox e Zen, conferido em 01/2027), a passagem é feita aqui: o miolo entra, o bloco preto do menu desliza e a imagem do trabalho cresce até virar a capa. Com movimento reduzido, nada disso roda.
// Nos outros, quem passa é o navegador: css/page.css e o bloco de baixo.
{
  const root = document.documentElement, $ = q => document.querySelector(q), sleep = ms => new Promise(r => setTimeout(r, ms)), SWAP = 600, TICK = 65, SYMBOLS = '/!<>-_\\[]{}=+*^?#' // 0,6 s, o tempo do título da abertura
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), native = 'PageRevealEvent' in window && 'CSSViewTransitionRule' in window, lit = $('.lit')
  const caseOf = url => url && new URL(url).pathname.match(/\/trabalhos\/[\w-]+/)?.[0], here = caseOf(location.href), cover = here && $('.cover img')
  const seen = e => e && (r => r.width && r.bottom > 0 && r.top < innerHeight)(e.getBoundingClientRect()), card = slug => slug && $(`.work a[href="${slug}"]`), imageOf = a => a?.querySelector('.shot img')

  // o texto de verdade continua no lugar, transparente; por cima, uma casa por letra, medida nele. Nada anda, a quebra de linha não muda e o leitor de tela lê o texto normal
  const scramble = el => {
    if (!el || el.querySelector('.mask')) return
    const mask = Object.assign(document.createElement('span'), { className: 'mask' }), home = el.getBoundingClientRect(), range = document.createRange(), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), cells = [], pen = new OffscreenCanvas(1, 1).getContext('2d'), look = getComputedStyle(el); pen.font = `${look.fontWeight} ${look.fontSize} Swap7`
    const wide = [...SYMBOLS].map(s => [s, pen.measureText(s).width]).sort((a, b) => a[1] - b[1]), fits = w => { const l = wide.filter(s => s[1] <= w * 1.04); return (l.length > 2 ? l : wide.slice(0, 3)).map(s => s[0]) } // símbolo largo não entra em casa estreita, senão encosta no vizinho
    mask.setAttribute('aria-hidden', 'true')
    for (let n; (n = walk.nextNode());) for (let i = 0; i < n.data.length; i++) { if (!n.data[i].trim() || n.parentElement.closest('svg')) continue
      range.setStart(n, i); range.setEnd(n, i + 1); const r = range.getBoundingClientRect(); if (!r.width) continue
      const cell = document.createElement('span'), ink = document.createElement('i'); cell.style.cssText = `left:${r.left - home.left - el.clientLeft}px;top:${r.top - home.top - el.clientTop}px;width:${r.width}px;height:${r.height}px;line-height:${r.height}px`; cell.append(ink); mask.append(cell); cells.push({ ink, c: n.data[i], set: fits(r.width) }) }
    if (!cells.length) return
    mask.style.color = look.color; el.append(mask); el.classList.add('scrambling'); const from = performance.now(); let tick = -1
    const end = () => { el.classList.remove('scrambling'); mask.remove(); removeEventListener('resize', end) }; addEventListener('resize', end)
    const frame = now => { if (!mask.isConnected) return; const t = Math.max(0, now - from), n = t / TICK | 0; if (t >= SWAP) return end()
      cells.forEach((s, i) => { if (s.done) return; if (t >= SWAP * (.18 + .82 * (i + 1) / cells.length) - 1) { s.done = true; s.ink.textContent = s.c; s.ink.className = 'plain' } else if (n !== tick) s.ink.textContent = s.set[Math.random() * s.set.length | 0] })
      tick = n; requestAnimationFrame(frame) }; frame(from)
  }

  // o que a página que sai deixa anotado para a que chega, só onde o navegador não passa sozinho
  let clicked = null; const place = img => seen(img) && (r => [r.left, r.top, r.width, r.height])(img.getBoundingClientRect())
  addEventListener('click', e => { const a = e.target.closest?.('a[href^="/trabalhos/"]'); clicked = a && !e.ctrlKey && !e.metaKey && !e.shiftKey ? { slug: caseOf(a.href), from: place(imageOf(a)) } : null })
  if (!native) addEventListener('pagehide', () => { try { sessionStorage.passage = JSON.stringify({ at: Date.now(), url: location.href, work: clicked || (cover && { slug: here, from: place(cover) }), lit: [lit.style.clipPath, lit.style.opacity] }) } catch {} })

  const timing = { duration: parseFloat(getComputedStyle(root).getPropertyValue('--duration-move')) || 180, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
  const fly = (img, [x, y, w, h]) => { const r = img.getBoundingClientRect(), ghost = Object.assign(new Image(), { src: img.currentSrc || img.src, className: 'flying', alt: '' }), px = (a, b, c, d) => ({ left: `${a}px`, top: `${b}px`, width: `${c}px`, height: `${d}px` })
    document.body.append(ghost); img.style.visibility = 'hidden'; const end = () => { img.style.visibility = ''; ghost.remove() }; Object.assign(ghost.style, px(r.left, r.top, r.width, r.height)); ghost.animate([px(x, y, w, h), px(r.left, r.top, r.width, r.height)], timing).finished.then(end, end) }

  const arrive = async again => { // again: a página voltou da memória, já desenhada
    let note = null; if (!native) try { note = JSON.parse(sessionStorage.passage || 'null'); sessionStorage.removeItem('passage'); if (Date.now() - note?.at > 10000) note = null } catch {}
    clicked = null; if (calm.matches) return root.classList.remove('arriving', 'carried')
    const from = note?.url || self.navigation?.activation?.from?.url, inside = !!from, work = note?.work, target = work && (work.slug === here ? cover : imageOf(card(work.slug))), at = [lit.style.clipPath, lit.style.opacity]
    const slide = ([clip, o]) => { lit.style.clipPath = clip; lit.style.opacity = o }, moves = note?.lit?.[1] === '1'
    if (moves) { lit.style.transition = 'none'; slide(note.lit) }
    const back = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
    await Promise.race([Promise.all([document.fonts.load('600 20px Swap7'), document.fonts.ready, note && !again && back && document.readyState !== 'complete' && new Promise(r => addEventListener('load', r, { once: true })), target && target.decode().catch(() => {})]), sleep(300)])
    if (moves) { lit.offsetWidth; lit.style.transition = ''; if (at[1] === '1') slide(at); else lit.style.opacity = 0 }
    root.classList.remove('arriving', 'carried')
    if (work?.from && seen(target)) fly(target, work.from) // mede antes de o miolo começar a andar
    if (!again) scramble($('.intro h1,.about h1'))
    if (inside) { if (!again) scramble($('.lit .now,.talk[aria-current=page]')); const name = card(caseOf(from))?.querySelector('strong'); if (!here && seen(name)) scramble(name) }
    if (note && !again) for (const e of document.querySelectorAll('main,.site-footer')) e.animate([{ opacity: 0, transform: 'translateY(12px)' }, {}], timing)
  }
  arrive(false); addEventListener('pageshow', e => { if (e.persisted) arrive(true) })

  // onde o navegador passa sozinho: a imagem do trabalho clicado e a capa do caso levam o mesmo nome, e ele leva uma até a outra. Na volta, a capa encolhe até o lugar dela na lista
  const name = (e, over) => { if (!seen(e)) return; e.style.viewTransitionName = 'work'; over.finished.finally(() => { e.style.viewTransitionName = '' }) }, link = slug => slug && $(`a[href="${slug}"] .shot img`)
  addEventListener('pageswap', e => { if (!e.viewTransition || !e.activation) return; const to = caseOf(e.activation.entry.url); name(to ? link(to) : cover, e.viewTransition) })
  addEventListener('pagereveal', e => { const from = self.navigation?.activation?.from?.url; if (e.viewTransition && from) name(seen(cover) ? cover : link(caseOf(from)), e.viewTransition) })
  for (const a of document.querySelectorAll('a[href^="/trabalhos/"]')) a.addEventListener('pointerenter', () => { new Image().src = `/img/works/${a.getAttribute('href').split('/').pop()}/cover.avif` }, { once: true }) // a capa já chega pronta
}
