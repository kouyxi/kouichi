// O que não é a cena: hora de Goiânia, bloco do menu e menu do celular. A chegada em cada página está em passage.js.
const clock = () => { document.querySelector('time').textContent = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date()) }
clock(); setInterval(clock, 10000)

// a logo assenta no ponto da tela: a base das letras (84 dos 96 de altura) e a haste do k caem num pixel inteiro em qualquer zoom; sem isto a curva do "o" se confunde com a base
const seat = () => { for (const svg of document.querySelectorAll('.logo svg')) { svg.style.translate = ''; const r = svg.getBoundingClientRect(), off = v => (Math.round(v * devicePixelRatio) / devicePixelRatio - v).toFixed(3); if (r.width) svg.style.translate = `${off(r.left)}px ${off(r.top + r.height * 84 / 96)}px` } }
seat(); addEventListener('resize', seat); document.fonts.ready.then(seat)

// o cabeçalho: colado no começo da página, solto depois que rola. A classe top já vem posta no <head>; aqui ela se acerta sem animar, e só depois a troca ganha movimento
{
  const root = document.documentElement, header = document.querySelector('.site-header'), lay = () => root.classList.toggle('top', scrollY < 24)
  lay(); addEventListener('scroll', lay, { passive: true }); addEventListener('load', () => { lay(); setTimeout(() => header.classList.add('moves'), 50) })
}

// o menu: um bloco preto só (.lit, uma cópia do menu em branco sobre preto, recortada num link). Mora na página aberta e desliza até o link do mouse, do teclado ou do dedo; onde nenhuma página do menu está aberta, aparece e some
{
  const nav = document.querySelector('.site-nav'), links = [...nav.querySelectorAll('a')], now = nav.querySelector('[aria-current]'), lit = Object.assign(document.createElement('span'), { className: 'lit' })
  lit.setAttribute('aria-hidden', 'true'); lit.append(...links.map(a => Object.assign(document.createElement('span'), { textContent: a.textContent, className: a === now ? 'now' : '' }))); nav.append(lit)
  const still = put => { lit.style.transition = 'none'; put(); lit.offsetWidth; lit.style.transition = '' } // muda sem animar
  const light = (a = now) => { if (!a) { lit.style.opacity = 0; return } const cut = () => { lit.style.clipPath = `inset(0 ${nav.offsetWidth - a.offsetLeft - a.offsetWidth}px 0 ${a.offsetLeft}px round ${getComputedStyle(a).borderRadius})` }; if (+getComputedStyle(lit).opacity) cut(); else still(cut); lit.style.opacity = 1 }
  const back = () => light(links.find(a => a.matches(':focus-visible'))), rest = () => still(() => light(links.find(a => a.matches(':hover,:focus-visible'))))
  for (const a of links) { a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') light(a) }); a.addEventListener('pointerdown', () => light(a)); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) light(a) }); a.addEventListener('blur', () => { if (!nav.matches(':hover')) light() }) }
  nav.addEventListener('pointerleave', back); nav.addEventListener('pointercancel', back)
  const settle = () => document.documentElement.classList.contains('carried') || rest(); rest(); addEventListener('pagereveal', settle); addEventListener('pageshow', e => { if (e.persisted) settle() }); new ResizeObserver(settle).observe(nav) // a letra carregou, a janela mudou ou a página voltou da memória: mede de novo
}

// o botão segue o mouse, de leve: no meio fica parado, na beira anda --pull; quando o mouse sai, volta. Para em ponto inteiro da tela, para a letra não borrar
{
  const token = name => getComputedStyle(document.documentElement).getPropertyValue(name), pull = parseFloat(token('--pull')), calm = matchMedia('(prefers-reduced-motion: reduce)')
  const step = (at, start, size) => Math.round(Math.max(-1, Math.min(1, (at - start) / size * 2 - 1)) * pull * devicePixelRatio) / devicePixelRatio
  for (const b of document.querySelectorAll('.button')) {
    b.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || calm.matches) return; const r = b.getBoundingClientRect(), [x = 0, y = 0] = getComputedStyle(b).translate.split(' ').map(v => parseFloat(v) || 0); b.style.translate = `${step(e.clientX, r.left - x, r.width)}px ${step(e.clientY, r.top - y, r.height)}px` })
    b.addEventListener('pointerleave', () => { b.style.translate = '' }); addEventListener('pagehide', () => { b.style.translate = '' })
  }
}

const menu = document.querySelector('.menu')
document.querySelector('.menu-button').addEventListener('click', () => { menu.showModal(); seat() })
menu.addEventListener('click', e => { if (e.target.closest('a,.menu-close')) menu.close() })

// o filme do Sobre: anda sozinho, então tem pausa; com movimento reduzido, começa parado
const film = document.querySelector('.film video')
if (film) {
  const button = document.querySelector('.film .pause'), show = () => { button.setAttribute('aria-label', film.paused ? 'Tocar o filme' : 'Pausar o filme'); button.querySelector('path').setAttribute('d', film.paused ? 'M5 3l8 5-8 5z' : 'M5 3v10M11 3v10') }
  for (const e of ['play', 'pause']) film.addEventListener(e, show)
  button.addEventListener('click', () => film.paused ? film.play() : film.pause())
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) film.play().catch(show); else show()
}
