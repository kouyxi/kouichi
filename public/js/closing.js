// O fim da página: a frase troca sozinha, para sempre, com a mesma linguagem do título. Uma troca passa pelas fontes de "Design", a seguinte pelos símbolos de "engineer".
// Tempo de cada volta: 0,65 s trocando e 2,1 s parada, para dar para ler. Cada frase tem o seu objeto em index.html, na mesma ordem. Frase nova: rodar source/letters/swap_fonts.py, que recorta as fontes com as letras daqui.
{
  const PHRASES = ['Me conta|a sua ideia.', 'Me manda|o rascunho.', 'Me mostra|o problema.', 'Me traz|o site antigo.']
  const SWAP = 650, HOLD = 2100, FLIP = 65, SYMBOLS = '/!<>-_\\[]{}=+*^?#', FACES = ['Swap1', 'Swap2', 'Swap3', 'Swap4', 'Swap5', 'Swap6']
  const root = document.querySelector('.closing'), box = root.querySelector('.phrase'), range = document.createRange()
  let at = 0, turn = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, seen = false, timer = 0, raf = 0, slots = []
  const pick = list => list[Math.random() * list.length | 0]

  // escreve a frase inteira, sem truque: é assim que ela fica parada
  const write = text => { box.innerHTML = text.split('|').map(l => `<span class="line">${l}</span>`).join(' ') }
  // o objeto troca junto: o antigo se desfaz em quadrados, os quadrados viram os do novo, e o novo fica nítido. Cada passo dura o mesmo que uma troca de letra
  const objects = [...root.querySelectorAll('.objects img')], canvas = root.querySelector('.objects canvas'), ink = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)')
  const STEPS = [[10, 0], [20, 0], [40, 0], [40, .35], [40, .7], [40, 1], [20, 1], [10, 1]] // lado do quadrado, de 400 de altura, e quanto já é do objeto novo
  const show = el => [...objects, canvas].forEach(o => o.classList.toggle('on', o === el))
  const grid = (img, side) => { // as cores do objeto, uma por quadrado; quadrado quase vazio some, para a borda ficar inteira
    const w = canvas.width / side, h = canvas.height / side, c = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true }), wide = img.naturalWidth / side
    c.imageSmoothingQuality = 'high'; c.drawImage(img, (w - wide) / 2, 0, wide, h); return c.getImageData(0, 0, w, h).data
  }
  const mosaic = (old, now) => { // devolve quem desenha o passo n; a ordem dos quadrados é sorteada a cada troca
    const order = Array.from({ length: 110 }, Math.random)
    return n => { const [side, part] = STEPS[n], a = part < 1 && grid(old, side), b = part > 0 && grid(now, side), w = canvas.width / side; ink.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < w * canvas.height / side; i++) { const d = part === 1 || part && order[i] < part ? b : a, k = i * 4; if (d[k + 3] < 110) continue
        ink.fillStyle = `rgb(${d[k]},${d[k + 1]},${d[k + 2]})`; ink.fillRect(i % w * side, (i / w | 0) * side, side, side) } }
  }
  // cada letra ganha uma casa com a largura que tem na frase pronta: nada anda para o lado durante a troca
  const split = () => {
    slots = []
    for (const line of box.children) { const node = line.firstChild, text = node.data, x = []; for (let i = 0; i < text.length; i++) { range.setStart(node, i); range.setEnd(node, i + 1); x.push(range.getBoundingClientRect().left) } x.push(line.getBoundingClientRect().right)
      line.textContent = ''; [...text].forEach((c, i) => { const el = document.createElement('i'); el.style.width = `${x[i + 1] - x[i]}px`; line.append(el); if (c !== ' ') slots.push({ el, c, face: -1, done: false }) }) }
  }
  const finish = () => { cancelAnimationFrame(raf); raf = 0; write(PHRASES[at]); show(objects[at]) }
  const swap = () => {
    const old = objects[at]; at = (at + 1) % PHRASES.length; const now = objects[at], draw = !calm.matches && old.naturalWidth && now.naturalWidth && mosaic(old, now); let step = -1; if (!draw) show(now)
    const symbols = turn++ % 2 === 1; write(PHRASES[at]); split(); const from = performance.now()
    const frameOf = time => {
      const t = time - from, n = Math.max(0, t / FLIP | 0); if (t >= SWAP) { finish(); return next() }
      if (draw && n !== step) { step = n; if (n < STEPS.length) { draw(n); show(canvas) } else show(now) }
      slots.forEach((s, i) => { if (s.done) return
        if (t >= SWAP * (.18 + .82 * (i + 1) / slots.length) - 1) { s.done = true; s.el.textContent = s.c; s.el.style.fontFamily = '' }
        else if (n !== s.face) { s.face = n; s.el.textContent = symbols ? pick(SYMBOLS) : s.c; s.el.style.fontFamily = symbols ? 'Swap7' : pick(FACES.filter(f => f !== s.el.style.fontFamily)) } })
      raf = requestAnimationFrame(frameOf)
    }
    frameOf(from)
  }
  const next = () => { clearTimeout(timer); if (!paused && seen && !document.hidden) timer = setTimeout(swap, HOLD) }

  const button = root.querySelector('.pause'), label = () => { button.setAttribute('aria-label', paused ? 'Tocar a frase' : 'Pausar a frase'); button.querySelector('path').setAttribute('d', paused ? 'M5 3l8 5-8 5z' : 'M5 3v10M11 3v10') }
  button.addEventListener('click', () => { paused = !paused; if (raf) finish(); label(); next() }); label()
  document.addEventListener('visibilitychange', next)
  document.fonts.ready.then(() => { write(PHRASES[at])
    addEventListener('resize', () => { if (raf) finish(); next() })
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!raf) next() }, { threshold: .5 }).observe(box)
    for (const f of [...FACES, 'Swap7']) document.fonts.load(`600 20px ${f}`) }) // antes da primeira troca, para nenhuma letra piscar na fonte errada
}
