// O pombo do fim de Processo: pousa em cima da conversa, anda enquanto a resposta não vem e olha para quem lê quando ela chega. Depois disso só se mexe se alguém mexer: anda atrás do mouse, na borda da conversa, e leva susto no clique. Mandou no WhatsApp, ele sai voando e volta
{
  const bird = document.querySelector('.pigeon'), night = document.querySelector('.night'), send = night.querySelector('.send'), calm = matchMedia('(prefers-reduced-motion: reduce)')
  const STAND = 0, WALK = 1, STARE = 2, SCARE = 3, STEP = 16, BEAT = 80 // um passo a cada 160 ms: cabeça para a frente, corpo alcança
  let x = 0, goal = 0, face = 1, pace = 0, hold = 0, air = false, alive = false, touch = false
  const pose = n => { bird.dataset.pose = n }, put = (y = 0) => { bird.style.translate = `${x}px ${y}px` }
  const turn = to => { if (to !== face) { face = to; bird.style.scale = `${face} 1` } }
  const range = () => { const all = bird.parentElement.clientWidth, w = bird.offsetWidth, left = bird.offsetLeft; return [24 - .28 * w - left, all - 24 - .97 * w - left] }
  const stop = n => { clearInterval(pace); pace = 0; pose(n) }
  const walk = () => {
    if (pace || air || !alive) return; clearTimeout(hold); let odd = false
    pace = setInterval(() => {
      if (!odd && Math.abs(goal - x) < STEP) return stop(touch ? STARE : STAND)
      odd = !odd; if (odd) { turn(goal < x ? 1 : -1); pose(WALK) } else { x += Math.sign(goal - x) * STEP; pose(STAND); put() }
    }, BEAT)
  }
  const go = to => { const [a, b] = range(); goal = Math.max(a, Math.min(b, to)); if (Math.abs(goal - x) > STEP * 2) walk() }
  const stare = ms => { stop(STARE); clearTimeout(hold); hold = setTimeout(() => { if (!touch && !pace && !air) pose(STAND) }, ms) }
  const fly = (y, side, ms, curve) => bird.animate([{}, { translate: `${x + side}px ${y}px`, opacity: side ? 0 : 1 }], { duration: ms, easing: curve, fill: 'forwards' })
  const land = () => { bird.getAnimations().forEach(a => { if (a instanceof Animation && !(a instanceof CSSTransition)) a.cancel() }); put(); pose(SCARE); air = true; bird.classList.add('here')
    bird.animate([{ translate: `${x + 140}px -120px`, opacity: 0 }, { opacity: 1, offset: .5 }, {}], { duration: 200, easing: 'cubic-bezier(.3,.6,.4,1)' }).onfinish = () => { air = false; pose(STAND); if (goal !== x) walk() } }
  night.addEventListener('talk', ({ detail }) => {
    if (calm.matches) return bird.classList.add('here')
    if (detail === 'sent') { alive = true; goal = x - STEP * 4; land() }
    if (detail === 'sent answered') { goal = x; stare(1600) }
  })
  night.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || calm.matches || touch || !bird.classList.contains('here')) return; const r = bird.parentElement.getBoundingClientRect(); go(e.clientX - r.x - bird.offsetLeft - .62 * bird.offsetWidth) }, { passive: true })
  bird.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !calm.matches && !air) { touch = true; goal = x; stop(STARE) } })
  bird.addEventListener('pointerleave', () => { touch = false; if (!air && !pace) pose(STAND) })
  // susto: pula, bate as asas e fica olhando
  bird.addEventListener('click', () => { if (calm.matches || air) return; stop(SCARE); air = true; bird.animate([{}, { translate: `${x}px -56px`, easing: 'ease-in' }, {}], { duration: 400, easing: 'ease-out' }).onfinish = () => { air = false; stare(1400) } })
  send.addEventListener('click', () => { if (calm.matches || air || !alive) return; stop(SCARE); air = true; fly(-160, 200, 200, 'ease-in').onfinish = () => setTimeout(() => { goal = x; land(); hold = setTimeout(() => stare(1400), 220) }, 1500) })
}
