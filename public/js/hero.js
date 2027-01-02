// A abertura. Parada, só a palavra "Design" selecionada, com a medida; quem se mexe é ele, digitando.
// No mouse: a letra de "Design" mostra o desenho (contorno, pontos e medida); a de "engineer" se embaralha em símbolos, como na chegada, e para em azul.
// Ninguém mexeu: depois da chegada, o "g" de "Design" se abre uma vez e fecha, para contar que dá para mexer. Puxou, a letra vem junto; soltou, volta sozinha.
const $ = s => document.querySelector(s), stage = $('.stage'), person = $('.person'), over = $('.over'), letters = $('.letters')
const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim() // cor e tempo moram em css/tokens.css
const MOVE = parseFloat(token('--duration-move')) * (token('--duration-move').endsWith('ms') ? 1 : 1000)
// em pé, no celular e no tablet, as palavras empilham: quem decide é --stacked, em css/tokens.css, lido em layout()
const STACK = { matches: false }, CALM = matchMedia('(prefers-reduced-motion: reduce)')
const photo = new Image()
let W = 0, H = 0, em = 0, edge = 0, ratio = 1, fx = 0, fy = 0, box = {}, paused = CALM.matches
let active = null, holding = null, moved = false, pointer = null

const el = (name, attrs = {}, parent) => { const n = document.createElementNS('http://www.w3.org/2000/svg', name); for (const k in attrs) n.setAttribute(k, attrs[k]); parent?.append(n); return n }

/* ---------- as peças: uma por letra, com o contorno real da fonte ---------- */
const probe = document.createElement('canvas').getContext('2d')
// pontos do contorno que ficam à vista; os de emenda, dentro da letra, saem
function anchors(d) {
  const path = new Path2D(d), nodes = [], seen = new Set(); let at = [0, 0]
  for (const [, c, args] of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    const v = (args.match(/-?[\d.]+/g) || []).map(Number); if (!v.length) continue
    const p = v.slice(-2), arms = c === 'C' ? [[at, v.slice(0, 2)], [p, v.slice(2, 4)]] : []; nodes.push({ p, arms }); at = p
  }
  const border = ([x, y]) => { for (let a = 0; a < 16; a++) if (!probe.isPointInPath(path, x + Math.cos(a * Math.PI / 8 + .1) * .7, y + Math.sin(a * Math.PI / 8 + .1) * .7)) return true }
  return nodes.filter(n => { const k = n.p.map(q => q.toFixed(0)).join(); if (seen.has(k) || !border(n.p)) return false; seen.add(k); n.arms = n.arms.filter(a => border(a[0])); return true })
}
// "Design" tem uma fonte por letra; "engineer" é todo na Geist. FEET: a sola dele fica na linha de base.
const FEET = .02
const extent = word => [0, 1, 2, 3].map(n => Math[n % 2 ? 'max' : 'min'](...GLYPHS[word].map(g => g.b[n]))), ends = { design: extent('design'), engineer: extent('engineer') }
// "Design" é mais estreita que "engineer". Para ele ficar no centro exato da página, a diferença se divide em doses que não se notam:
// "Design" um pouco maior (FIT) e mais aberta (OPEN), "engineer" mais fechada (TIGHT), em centésimos de letra; o resto vai para o vão e a margem, em layout()
const FIT = 1.07, OPEN = 4.6, TIGHT = 1
const space = (word, fit, track) => { const x0 = extent(word)[0]
  const move = (d, dx) => { let i = 0; return d.replace(/[MLCZ]|-?[\d.]+/g, t => /[A-Z]/.test(t) ? (i = 0, t) : (i++ % 2 ? +t * fit : (+t - x0) * fit + x0 + dx).toFixed(2)) }
  const shift = (b, dx) => b.map((v, i) => i < 2 ? (v - x0) * fit + x0 + dx : v * fit)
  GLYPHS[word] = GLYPHS[word].map((g, i) => ({ ...g, d: move(g.d, i * track), swap: g.swap?.map(d => move(d, i * track)), b: shift(g.b, i * track), ...(g.dot && { dot: move(g.dot, i * track), db: shift(g.db, i * track) }) })); ends[word] = extent(word) }
space('design', FIT, OPEN); space('engineer', 1, -TIGHT)
const parts = [], words = {}
for (const word of ['design', 'engineer']) {
  words[word] = GLYPHS[word].map((g, i) => {
    // o pingo torto é parte do "i": anda, abre e se mede com ele
    const whole = d => d + ' ' + (g.dot || ''), d = whole(g.d), b = g.dot ? g.b.map((v, n) => Math[n % 2 ? 'max' : 'min'](v, g.db[n])) : g.b, node = el('g', { class: 'part' }, letters)
    for (const name of ['edge', 'body']) el('path', { d, class: name }, node)
    const p = { word, i, c: g.c, font: g.font, b, d, path: new Path2D(d), nodes: anchors(d), swap: g.swap?.map(whole), node, dx: 0, dy: 0, hit: el('rect', { class: 'hit' }, node) }
    parts.push(p); return p
  })
}

/* ---------- medidas ---------- */
function layout() {
  const r = stage.getBoundingClientRect(), stack = STACK.matches = token('--stacked') === '1', a = ends.design, b = ends.engineer, wa = (a[1] - a[0]) / 100, wb = (b[1] - b[0]) / 100, GAP = 1.12
  W = r.width; H = r.height; ratio = Math.min(devicePixelRatio || 1, 2); edge = parseFloat(token('--margin'))
  fx = r.left % 1; fy = (r.top + scrollY) % 1 // a página centraliza em fração de pixel; a caixa desconta, para a linha sair nítida
  em = parseFloat(getComputedStyle(stage).fontSize); em *= Math.min(1, W / em / (stack ? Math.max(wa, wb) : 2 * wb + GAP))
  const k = em / 100, size = em * (stack ? 2.85 : 2.5)
  let ax, bx, ay, by
  if (stack) { // ele pisa em cima do "g" e do "n" de "engineer", com o pingo do "i" entre as botas
    ax = (W - wa * em) / 2 - a[0] * k; bx = (W - wb * em) / 2 - b[0] * k; ay = Math.round(32 + .8625 * em); by = Math.round(ay + 3.616 * em)
    box = { s: size, x: W / 2 - .03 * em - size * .492, y: by - .573 * em - size * .982 }
  } else {
    ax = W / 2 - (GAP / 2 + (wb - wa) * .4) * em - a[1] * k; bx = W / 2 + GAP / 2 * em - b[0] * k; ay = by = Math.round(2.39 * em)
    box = { s: size, x: W / 2 - size * .492, y: ay + em * FEET - size * .982 }
  }
  Object.assign(words.design, { x: ax, y: ay }); Object.assign(words.engineer, { x: bx, y: by })
  for (const p of parts) {
    // a área do mouse vai até o meio do espaço vizinho, para o destaque não piscar entre as letras
    const list = words[p.word], n = p.i, [x0, x1, y0, y1] = [n ? (list[n - 1].b[1] + p.b[0]) / 2 : p.b[0] - 3, list[n + 1] ? (list[n + 1].b[0] + p.b[1]) / 2 : p.b[1] + 3, Math.min(p.b[2], -58), Math.max(p.b[3], 4)]
    for (const [key, v] of [['x', x0], ['y', y0], ['width', x1 - x0], ['height', y1 - y0]]) p.hit.setAttribute(key, v)
  }
  Object.assign(person.style, { left: box.x + 'px', top: box.y + 'px', width: size + 'px', height: size + 'px' }); person.width = person.height = Math.round(size * ratio)
  for (const p of parts) { const o = words[p.word]; p.k = k; p.ox = o.x; p.oy = o.y; p.x0 = o.x + p.b[0] * k; p.x1 = o.x + p.b[1] * k; p.y0 = o.y + p.b[2] * k; p.y1 = o.y + p.b[3] * k; place(p) }
  for (const p of words.engineer) p.cells = null
  show()
}

const place = p => { p.node.style.transform = `translate(${p.ox + p.dx}px,${p.oy + p.dy}px) scale(${p.k})` }
const spot = (p, [x, y]) => [p.ox + p.dx + x * p.k, p.oy + p.dy + y * p.k]
const area = p => ({ l: p.x0 + p.dx, r: p.x1 + p.dx, t: p.y0 + p.dy, b: p.y1 + p.dy })

/* ---------- a seleção: caixa colada na tinta, medida real. Parada, a palavra "Design" inteira; no mouse, a letra dela ---------- */
const px = v => Math.round(v), snap = (v, f) => Math.round(v + f) - f + .5
function tag(x, y, text, left) {
  const g = el('g', {}, over), t = el('text', { y: y + 4.5 }, g); t.textContent = text
  const w = t.getComputedTextLength() + 18; if (left) x += w / 2 - 1; x = Math.max(w / 2 - edge + 6, Math.min(W + edge - w / 2 - 6, x)); t.setAttribute('x', x)
  g.prepend(el('rect', { class: 'tag', x: x - w / 2, y: y - 11, width: w, height: 22, rx: 3 }))
}
function frame(x0, y0, x1, y1) {
  el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0 }, over)
  for (const x of [x0, x1]) for (const y of [y0, y1]) el('rect', { class: 'handle', x: x - 3, y: y - 3, width: 6, height: 6 }, over)
}
function show() {
  over.replaceChildren(); const p = active?.word === 'design' ? active : null
  parts.forEach(q => { q.node.classList.toggle('open', q === p); q.node.classList.toggle('touched', q === active && !p) })
  if (active && !p) return // em "engineer" a letra já responde inteira, em azul: sem caixa, para não competir
  const all = words.design.map(area), { l: x0, r: x1, t: y0, b: y1 } = p ? area(p) : { l: Math.min(...all.map(q => q.l)), r: Math.max(...all.map(q => q.r)), t: Math.min(...all.map(q => q.t)), b: Math.max(...all.map(q => q.b)) }
  if (p) {
    for (const n of p.nodes) for (const [a, b] of n.arms) { const [ax, ay] = spot(p, a), [bx, by] = spot(p, b); if (Math.hypot(ax - bx, ay - by) < 12) continue; el('line', { class: 'arm', x1: ax, y1: ay, x2: bx, y2: by }, over); el('circle', { class: 'tip', cx: bx, cy: by, r: 2 }, over) }
    const seen = [] // letra muito detalhada: ponto colado em outro não aparece
    for (const n of p.nodes) { const [x, y] = spot(p, n.p); if (seen.some(q => Math.hypot(q[0] - x, q[1] - y) < 11)) continue; seen.push([x, y]); el('rect', { class: 'node', x: x - 3, y: y - 3, width: 6, height: 6 }, over) }
  }
  frame(snap(x0, fx), snap(y0, fy), snap(x1, fx), snap(y1, fy))
  // a etiqueta fica acima da palavra inteira, para não cobrir a vizinha; letra fora do lugar leva a sua
  const top = p && (p.dx || p.dy) ? y0 : Math.min(...all.map(q => q.t))
  tag(p ? (x0 + x1) / 2 : x0, top - 20, `${p ? p.font + ', ' : ''}${px(x1 - x0)} × ${px(y1 - y0)} px`, !p)
}

/* ---------- a mostra: uma vez por abertura, só na primeira tela e só se ninguém mexeu antes; quem volta de outra página do site já conhece ---------- */
let told = CALM.matches || (document.referrer.startsWith(location.origin) && performance.getEntriesByType('navigation')[0]?.type !== 'reload'), demo = null
function tell() {
  if (told || paused || active || holding || document.hidden || scrollY > H / 2) return; told = true
  demo = active = words.design[4]; over.classList.add('enter'); show()
  setTimeout(() => { over.classList.remove('enter'); if (active === demo && !holding) { active = null; show() } demo = null }, 1100)
}

/* ---------- puxar: a letra vem com o ponteiro e, solta, volta sozinha em MOVE ---------- */
addEventListener('pointermove', e => { pointer = e.pointerType === 'touch' ? null : [e.clientX, e.clientY] }, { passive: true })
function back(p) {
  const x = p.dx, y = p.dy, t0 = performance.now()
  const step = now => {
    const t = CALM.matches ? 1 : Math.min(1, Math.max(0, now - t0) / MOVE), e = (1 - t) ** 3; p.dx = x * e; p.dy = y * e; place(p)
    if (t < 1) p.flight = requestAnimationFrame(step); else if (!holding && active === p) { const under = pointer && document.elementFromPoint(...pointer); active = parts.find(q => q.hit === under) || null } // chegou: vale a letra que está embaixo do mouse
    show() }
  step(t0)
}
for (const p of parts) {
  const s = p.hit
  s.addEventListener('pointerenter', () => { told = true; if (!holding) { demo = null; over.classList.remove('enter'); active = p; show(); if (p.word === 'engineer') spin(p) } })
  s.addEventListener('pointerdown', e => {
    if (e.button || holding) return; cancelAnimationFrame(p.flight); holding = active = p; moved = false; s.setPointerCapture(e.pointerId); p.from = [e.clientX - p.dx, e.clientY - p.dy, e.clientX, e.clientY]; p.node.classList.add('held'); show() })
  s.addEventListener('pointermove', e => {
    if (holding !== p) return; const [x, y, x0, y0] = p.from; if (!moved && Math.hypot(e.clientX - x0, e.clientY - y0) < (e.pointerType === 'touch' ? 8 : 4)) return
    moved = true; const lim = [4 - edge, W + edge - 4, -12, H + 12], hold = (v, a, b) => Math.max(a, Math.min(b, v))
    p.dx = hold(e.clientX - x, lim[0] - p.x0, lim[1] - p.x1); p.dy = hold(e.clientY - y, lim[2] - p.y0, lim[3] - p.y1); place(p); show()
  })
  const drop = () => { if (holding !== p) return; holding = null; p.node.classList.remove('held'); if (p.dx || p.dy) back(p) }
  s.addEventListener('pointerup', drop); s.addEventListener('pointercancel', drop)
}
// no toque a letra tocada continua aberta; tocar fora fecha
letters.addEventListener('pointerleave', e => { if (!holding && e.pointerType !== 'touch') { active = null; show() } })
addEventListener('pointerdown', e => { if (active && !e.target.closest('.letters')) { active = null; show() } })

const pauseButton = $('.pause'), showPause = () => { pauseButton.setAttribute('aria-label', paused ? 'Tocar a cena' : 'Pausar a cena'); pauseButton.querySelector('path').setAttribute('d', paused ? 'M5 3l8 5-8 5z' : 'M5 3v10M11 3v10') }
pauseButton.addEventListener('click', () => { paused = !paused; rest(performance.now()); showPause() })

/* ---------- a pessoa ---------- */
// quadros: só o pedaço que muda, colado no lugar (coordenadas da pose de 1254 px; source/person/montar.sh). Se um não carregar, fica a pose parada.
const POSE = 1254, ink = person.getContext('2d'), work = Object.assign(document.createElement('canvas'), { width: POSE, height: POSE }), sheet = work.getContext('2d')
const FRAMES = Object.fromEntries(Object.entries({ eyes: [560, 159], left: [320, 440], right: [736, 440] }).map(([name, [x, y]]) => { const img = new Image(); img.src = `/img/${name}.webp`; return [name, { img, x, y }] }))
function drawPerson(up = []) {
  if (!photo.naturalWidth) return
  sheet.clearRect(0, 0, POSE, POSE); sheet.drawImage(photo, 0, 0, POSE, POSE)
  for (const { img, x, y } of up.map(name => FRAMES[name])) if (img.naturalWidth) { sheet.clearRect(x, y, img.naturalWidth, img.naturalHeight); sheet.drawImage(img, x, y) }
  ink.clearRect(0, 0, person.width, person.height); ink.drawImage(work, 0, 0, person.width, person.height)
}

/* ---------- o ritmo: ele digita como gente, em frases sorteadas, e não um lado e depois o outro ---------- */
const rand = (a, b) => a + Math.random() * (b - a), chance = p => Math.random() < p
// uma frase: palavras de tamanho e velocidade diferentes, a mesma mão até três vezes seguidas, às vezes apaga um trecho, às vezes dá enter; depois para e lê
function phrase(t) {
  const list = []; let hand = chance(.5) ? 'left' : 'right', run = 0
  const press = (which, gap, hold) => { list.push({ hand: which, from: t, to: t + hold }); t += gap }
  for (let words = Math.round(rand(1, 5)); words; words--) {
    const pace = rand(95, 170)
    for (let n = Math.round(rand(2, 8)); n; n--) {
      const same = run < 3 && chance(.45); run = same ? run + 1 : 1; if (!same) hand = hand === 'left' ? 'right' : 'left'
      const gap = pace * rand(.75, 1.35) * (chance(.08) ? 2.2 : 1) // de vez em quando hesita
      press(hand, gap, Math.min(rand(60, 120), gap * .7) * (chance(.2) ? 1.6 : 1)) // às vezes a tecla de uma mão ainda está embaixo quando a outra entra
    }
    t += rand(90, 320)
  }
  if (chance(.22)) { t += rand(150, 400); for (let n = Math.round(rand(3, 7)); n; n--) press('right', 95, 50) } // apagou
  if (chance(.4)) { t += rand(60, 200); press('right', 200, 150) } // enter
  return { list, end: t + (chance(.3) ? rand(1600, 3200) : rand(350, 1100)) }
}
let typing = { list: [], end: 0 }, blink = 0, shown = ''
const rest = now => { typing = { list: [], end: now + 500 }; blink = now + 2500; shown = ''; drawPerson() }
function movePerson(now) {
  if (now > typing.end) typing = phrase(now)
  if (now > blink + 130) blink = now + (chance(.15) ? 120 : rand(2200, 6500)) // às vezes pisca duas vezes
  const up = ['left', 'right'].filter(hand => typing.list.some(k => k.hand === hand && k.from <= now && now < k.to)); if (now > blink) up.push('eyes')
  if (up.join() !== shown) { shown = up.join(); drawPerson(up) } // só redesenha quando algo muda
}

/* ---------- "engineer" no mouse: quatro símbolos em 200 ms, e a letra de volta ---------- */
const wear = (p, d) => p.node.querySelectorAll('.body,.edge').forEach(e => e.setAttribute('d', d))
function spin(p) {
  if (CALM.matches || arrival) return; clearInterval(p.timer); let n = 0; const first = Math.random() * p.swap.length | 0
  const next = () => { if (n === 4) { clearInterval(p.timer); wear(p, p.d) } else wear(p, p.swap[(first + n++) % p.swap.length]) }; next(); p.timer = setInterval(next, 50)
}
/* ---------- a chegada, 0,6 s: "Design" prova outras fontes e "engineer" se embaralha em símbolos; as duas param da esquerda para a direita e acabam juntas ---------- */
const TRIES = 5, dice = Math.floor(Math.random() * 97); let arrival = CALM.matches ? null : { from: 0 }
function arrive(now) {
  arrival.from ||= now; const t = now - arrival.from, stop = active || paused; let busy = false // pôr o mouse numa letra ou pausar encerra na hora
  for (const p of parts) {
    if (!p.swap?.length) continue
    const code = p.word === 'engineer', u = stop ? 1 : t / (250 + p.i * (code ? 50 : 70)), n = u < 1 ? Math.floor(TRIES * (1 - (1 - u) ** 1.7)) : -1 // troca depressa no começo e devagar no fim
    if (n >= 0) busy = true
    if (n !== p.try) { p.try = n; wear(p, n < 0 ? p.d : p.swap[(code ? n * 5 + p.i * 7 + dice : n + p.i * 2) % p.swap.length]) }
  }
  if (!busy) { arrival = null; setTimeout(tell, 700) }
}
function tick(now) {
  if (arrival) arrive(now)
  if (!document.hidden && !paused) movePerson(now)
  requestAnimationFrame(tick)
}
showPause()
// o título não espera a foto: se ela falhar ou demorar, as letras aparecem do mesmo jeito
const start = () => { layout(); shown = ''; drawPerson() }, late = new Promise(r => setTimeout(r, 1500))
photo.onload = () => drawPerson(); photo.src = '/img/person.webp'
Promise.race([Promise.allSettled([document.fonts.load('600 13px Hanken', '1')]), late]).then(() => {
  start(); stage.classList.add('ready'); document.documentElement.classList.add('js')
  new ResizeObserver(start).observe(stage); rest(performance.now()); requestAnimationFrame(tick)
})
