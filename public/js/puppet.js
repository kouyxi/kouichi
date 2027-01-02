// O fantoche do fim de Trabalhos: surge de trás da conversa, fala quando a resposta chega e olha para o mouse, com a pupila solta de brinquedo. Sozinho ele só se mexe na chegada, menos de 3 s ao todo; depois é sempre resposta a quem mexe
{
  const root = document.querySelector('.puppet'), sock = root.querySelector('.sock'), night = document.querySelector('.night'), calm = matchMedia('(prefers-reduced-motion: reduce)')
  const eyes = [...root.querySelectorAll('.eye')].map(e => ({ e, pupil: e.firstElementChild, x: 0, y: 0, vx: 0, vy: 0 }))
  const SPRING = 260, DRAG = 9, REACH = .27 // mola da pupila: balança umas três vezes e para. REACH é até onde ela vai, em fração do olho
  const LINE = [1, 2, 1, 2, 0, 1, 2, 1, 0], BEAT = 95 // a fala: 0 boca fechada, 1 meio aberta, 2 aberta
  let look = null, frame = 0, last = 0, seen = false, talking = 0, chat = 0
  const mouth = n => { sock.dataset.mouth = n }
  const step = now => {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now; let busy = false
    for (const o of eyes) {
      const r = o.e.getBoundingClientRect(); let x = 0, y = 0
      if (look) { x = look.x - r.x - r.width / 2; y = look.y - r.y - r.height / 2; const d = Math.hypot(x, y), k = Math.min(1, d / r.width) / (d || 1); x *= k; y *= k }
      o.vx += (SPRING * (x - o.x) - DRAG * o.vx) * dt; o.vy += (SPRING * (y - o.y) - DRAG * o.vy) * dt; o.x += o.vx * dt; o.y += o.vy * dt
      const d = Math.hypot(o.x, o.y); if (d > 1) { o.x /= d; o.y /= d; o.vx *= -.4; o.vy *= -.4 } // bate na borda do olho e volta
      o.pupil.style.translate = `${(o.x * REACH * r.width).toFixed(2)}px ${(o.y * REACH * r.width).toFixed(2)}px`
      busy ||= Math.abs(o.vx) + Math.abs(o.vy) + Math.abs(x - o.x) + Math.abs(y - o.y) > .02
    }
    frame = busy && seen ? requestAnimationFrame(step) : 0
  }
  const wake = () => { if (!frame && seen && !calm.matches) { last = 0; frame = requestAnimationFrame(step) } }
  const shake = (x, y) => { eyes.forEach((o, i) => { o.vx += x * (i ? 1 : -1); o.vy += y }); wake() }
  const at = e => { const r = e.getBoundingClientRect(); look = { x: r.x + r.width / 2, y: r.y + r.height / 2 }; wake() }
  const talk = () => { clearInterval(talking); let n = 0; mouth(LINE[0]); talking = setInterval(() => { if (++n < LINE.length) return mouth(LINE[n]); clearInterval(talking); mouth(0) }, BEAT) }
  // a conversa anda em talk.js: mensagem de quem lê, ele olha para ela; a resposta, ele fala olhando para a pessoa
  night.addEventListener('talk', ({ detail }) => {
    root.classList.add('here'); if (calm.matches) return
    clearTimeout(chat)
    if (detail === 'sent') { clearInterval(talking); mouth(0); shake(9, -12); at(night.querySelector('.exchange.on .mine')) }
    if (detail === 'sent answered') { look = null; talk(); shake(6, -8) }
  })
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake() }).observe(root)
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && seen) { look = { x: e.clientX, y: e.clientY }; wake() } }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => { look = null; wake() })
  let top = scrollY; addEventListener('scroll', () => { const by = scrollY - top; top = scrollY; if (seen) shake(0, Math.max(-6, Math.min(6, -by / 12))) }, { passive: true })
  // mouse em cima: mostra a língua. Clique ou toque: se esconde e volta falando
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !calm.matches) { clearInterval(talking); mouth(2) } })
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearInterval(talking); mouth(0) } })
  root.addEventListener('click', () => { if (calm.matches) return; clearInterval(talking); mouth(0); root.classList.remove('here'); clearTimeout(chat); chat = setTimeout(() => { root.classList.add('here'); shake(12, -16); talk() }, 420) })
}
