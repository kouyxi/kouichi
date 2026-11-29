<script setup lang="ts">
// Rodapé (27/11/2026): verde-folha, o nome na largura da tela e tangerinas
// que caem e se empilham em cima dele. Vem do "playable objects" do Codegrid.
// É o último gesto da página e o único lugar onde ela brinca: o resto é
// sério porque o cliente compra confiança.
//
// A física (matter-js, ~25 KB comprimido) só carrega quando o rodapé
// aparece. Dá para arrastar e, com um toque, a tangerina pula. O arrasto
// fica só em cima da fruta: no celular, rolar no espaço vazio continua
// rolando a página.
// Com prefers-reduced-motion nada cai: as frutas já aparecem paradas no chão.
import { email, cidade, nomeCompleto, waLink, whatsappDisplay } from '~/data/contato'

// Rodapé v2 (27/11/2026): o mapa da página (no celular o menu só tem dois
// links), o WhatsApp escrito e a página de privacidade (o site usa Clarity
// e Google Analytics; a LGPD pede dizer isso).
const mapa = [
  { label: 'Site novo', href: '#servicos' },
  { label: 'Site invadido', href: '#site-invadido' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Quem faz', href: '#sobre' },
  { label: 'Dúvidas', href: '#faq' }
]
const whatsapp = waLink('Oi, Kouichi! Vi seu site. Meu negócio é ')

const ano = new Date().getFullYear()

type Fruta = { r: number; cara: boolean; giro: number }
const frutas = ref<Fruta[]>([])
const palco = ref<HTMLElement | null>(null)
const marca = ref<HTMLElement | null>(null)
const els = ref<HTMLElement[]>([])

onMounted(() => {
  const box = palco.value
  const nome = marca.value
  if (!box || !nome) return

  const celular = innerWidth < 700
  const n = celular ? 7 : 16
  frutas.value = Array.from({ length: n }, (_, i) => ({
    r: (celular ? 22 : 30) + Math.round(Math.random() * (celular ? 14 : 22)),
    cara: i % 4 === 1,
    giro: Math.round(Math.random() * 360)
  }))

  // O chão são as próprias letras: cada uma vira um bloco com o topo no
  // topo do desenho dela (a altura do K não é a do o). As frutas assentam
  // no x da letra, entre as hastes, e escorregam das curvas.
  const letras = () => medirLetras(box, nome)

  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (parado) {
    nextTick(() => {
      // parado: uma fruta em cima de cada letra larga o bastante
      const ls = letras().filter((l) => l.dir - l.esq > 40)
      frutas.value.forEach((f, i) => {
        const el = els.value[i]
        const l = ls[i]
        if (!el || !l) return
        const x = (l.esq + l.dir) / 2
        el.style.transform = `translate3d(${x - f.r}px, ${l.topo - 2 * f.r}px, 0) rotate(${f.giro}deg)`
        el.style.opacity = '1'
      })
    })
    return
  }

  let parar = () => {}
  const io = new IntersectionObserver(async ([e]) => {
    if (!e?.isIntersecting) return
    io.disconnect()
    const mod = await import('matter-js')
    const M = ((mod as any).default ?? mod) as typeof import('matter-js')
    parar = soltar(M, box, letras)
  }, { threshold: 0.3 })
  io.observe(box)

  // Começa a baixar a física uma tela e meia antes, para ela já estar aqui
  // quando o rodapé aparecer (o import() é o mesmo, o segundo pega o cache).
  const aquece = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    aquece.disconnect()
    import('matter-js')
  }, { rootMargin: '0px 0px 150% 0px' })
  aquece.observe(box)

  onBeforeUnmount(() => { io.disconnect(); aquece.disconnect(); parar() })
})

type Letra = { esq: number; dir: number; topo: number; redonda: boolean }

// Mede cada letra do nome: o x vem de um Range por caractere, o topo do
// desenho vem do canvas (actualBoundingBoxAscent) somado à linha de base.
function medirLetras(box: HTMLElement, nome: HTMLElement): Letra[] {
  const txt = nome.firstChild
  if (!txt || txt.nodeType !== 3) return []
  const cs = getComputedStyle(nome)
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return []
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  const ref = ctx.measureText('Kouichi')
  const asc = ref.fontBoundingBoxAscent
  const desc = ref.fontBoundingBoxDescent
  const b = box.getBoundingClientRect()
  const m = nome.getBoundingClientRect()
  const linha = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize)
  // a linha de base dentro da caixa de linha (meio-espaçamento dividido igual)
  const base = m.top - b.top + (linha - (asc + desc)) / 2 + asc
  const xAlt = ctx.measureText('x').actualBoundingBoxAscent
  const r = document.createRange()
  const out: Letra[] = []
  const s = txt.textContent ?? ''
  for (let i = 0; i < s.length; i++) {
    r.setStart(txt, i)
    r.setEnd(txt, i + 1)
    const q = r.getBoundingClientRect()
    const met = ctx.measureText(s[i]!)
    const esq = q.left - b.left + 2
    const dir = q.right - b.left - 2
    if (s[i] === 'h') {
      // o h tem a haste alta à esquerda e o ombro na altura do x
      const corte = esq + (dir - esq) * 0.36
      out.push({ esq, dir: corte, topo: base - met.actualBoundingBoxAscent, redonda: false })
      out.push({ esq: corte, dir, topo: base - xAlt, redonda: true })
    } else {
      out.push({ esq, dir, topo: base - met.actualBoundingBoxAscent, redonda: 'oucs'.includes(s[i]!) })
    }
  }
  return out
}

function soltar(M: typeof import('matter-js'), box: HTMLElement, letras: () => Letra[]) {
  const { Engine, Bodies, Body, Composite, Constraint } = M
  const engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0012 } })
  const mundo = engine.world

  let estaticos: Matter.Body[] = []
  const montarParedes = () => {
    if (estaticos.length) Composite.remove(mundo, estaticos)
    const w = box.clientWidth
    const h = box.clientHeight
    const g = 200
    const fundo = 1200
    estaticos = [
      // chão no pé do rodapé, para o que cair fora das letras
      Bodies.rectangle(w / 2, h + g / 2, w * 3, g, { isStatic: true }),
      Bodies.rectangle(-g / 2, h - 2000, g, 4000, { isStatic: true }),
      Bodies.rectangle(w + g / 2, h - 2000, g, 4000, { isStatic: true }),
      ...letras().map((l) => {
        const lw = Math.max(8, l.dir - l.esq)
        return Bodies.rectangle((l.esq + l.dir) / 2, l.topo + fundo / 2, lw, fundo, {
          isStatic: true,
          chamfer: l.redonda ? { radius: [Math.min(lw / 2, 60), Math.min(lw / 2, 60), 0, 0] } : undefined
        })
      })
    ]
    Composite.add(mundo, estaticos)
  }
  montarParedes()

  const w = box.clientWidth
  const corpos = frutas.value.map((f, i) =>
    Bodies.circle(f.r + Math.random() * (w - 2 * f.r), -f.r - i * 70 - Math.random() * 60, f.r, {
      restitution: 0.42,
      friction: 0.08,
      frictionAir: 0.012,
      density: 0.0016,
      angle: (f.giro * Math.PI) / 180
    })
  )
  Composite.add(mundo, corpos)
  els.value.forEach((el) => { el.style.opacity = '1' })

  // arrasto: uma mola do dedo até o ponto da fruta onde ele pegou
  const solta: Array<() => void> = []
  corpos.forEach((corpo, i) => {
    const el = els.value[i]
    if (!el) return
    let mola: Matter.Constraint | null = null
    let ini = { x: 0, y: 0, t: 0 }
    const pos = (ev: PointerEvent) => {
      const b = box.getBoundingClientRect()
      return { x: ev.clientX - b.left, y: ev.clientY - b.top }
    }
    const down = (ev: PointerEvent) => {
      try { el.setPointerCapture(ev.pointerId) } catch {}
      const p = pos(ev)
      ini = { ...p, t: performance.now() }
      mola = Constraint.create({
        pointA: p,
        bodyB: corpo,
        pointB: { x: p.x - corpo.position.x, y: p.y - corpo.position.y },
        stiffness: 0.16,
        damping: 0.08,
        length: 0
      })
      Composite.add(mundo, mola)
      el.classList.add('is-pego')
    }
    const move = (ev: PointerEvent) => { if (mola) mola.pointA = pos(ev) }
    const up = (ev: PointerEvent) => {
      if (!mola) return
      Composite.remove(mundo, mola)
      mola = null
      el.classList.remove('is-pego')
      const p = pos(ev)
      // toque curto e parado: pulo
      if (Math.hypot(p.x - ini.x, p.y - ini.y) < 6 && performance.now() - ini.t < 260) {
        Body.setVelocity(corpo, { x: (Math.random() - 0.5) * 8, y: -13 })
        Body.setAngularVelocity(corpo, (Math.random() - 0.5) * 0.3)
      }
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    solta.push(() => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    })
  })

  // só calcula enquanto o rodapé está na tela
  let visivel = true
  let raf = 0
  let antes = performance.now()
  const passo = (t: number) => {
    Engine.update(engine, Math.min(t - antes, 32))
    antes = t
    corpos.forEach((c, i) => {
      const el = els.value[i]
      const f = frutas.value[i]
      if (!el || !f) return
      // fruta que escapou (redimensionou a janela, foi jogada longe) volta por cima
      if (c.position.y > box.clientHeight + 200 || c.position.x < -200 || c.position.x > box.clientWidth + 200) {
        Body.setPosition(c, { x: box.clientWidth / 2, y: -f.r })
        Body.setVelocity(c, { x: 0, y: 0 })
      }
      el.style.transform = `translate3d(${c.position.x - f.r}px, ${c.position.y - f.r}px, 0) rotate(${c.angle}rad)`
    })
    raf = visivel ? requestAnimationFrame(passo) : 0
  }
  raf = requestAnimationFrame(passo)

  const io = new IntersectionObserver(([e]) => {
    visivel = !!e?.isIntersecting
    if (visivel && !raf) { antes = performance.now(); raf = requestAnimationFrame(passo) }
  })
  io.observe(box)

  let rt = 0
  const onResize = () => { clearTimeout(rt); rt = window.setTimeout(montarParedes, 150) }
  addEventListener('resize', onResize, { passive: true })

  return () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    removeEventListener('resize', onResize)
    solta.forEach((s) => s())
    Engine.clear(engine)
  }
}
</script>

<template>
  <footer class="pe cap-folha">
    <div class="pe-topo">
      <!-- Etiqueta costurada na peça: quem fez, onde, quando. -->
      <dl class="pe-tag">
        <div class="pe-tag-kana"><span class="kana" lang="ja">コウイチ</span></div>
        <div><dt>Feito por</dt><dd>{{ nomeCompleto }}</dd></div>
        <div><dt>Em</dt><dd>{{ cidade }}</dd></div>
        <div><dt>Ano</dt><dd>{{ ano }}</dd></div>
      </dl>
      <nav class="pe-col" aria-label="Seções da página">
        <p class="pe-col-t">Nesta página</p>
        <a v-for="l in mapa" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <div class="pe-col">
        <p class="pe-col-t">Contato</p>
        <a :href="whatsapp" target="_blank" rel="noopener" data-track="wa_rodape">WhatsApp {{ whatsappDisplay }}</a>
        <a :href="`mailto:${email}`">{{ email }}</a>
        <NuxtLink to="/privacidade">Privacidade</NuxtLink>
        <a href="#topo" class="pe-topo-link">Voltar ao topo ↑</a>
      </div>
    </div>

    <p ref="marca" class="pe-marca" aria-hidden="true">Kouichi</p>

    <div ref="palco" class="pe-palco" aria-hidden="true">
      <span
        v-for="(f, i) in frutas"
        :key="i"
        :ref="(el) => { if (el) els[i] = el as HTMLElement }"
        class="pe-fruta"
        :style="{ width: `${f.r * 2}px`, height: `${f.r * 2}px` }"
      >
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="54" r="44" fill="#E8631F" />
          <path d="M9 64 Q50 104 91 64 Q84 96 50 98 Q16 96 9 64Z" fill="#121212" opacity="0.1" />
          <ellipse cx="32" cy="34" rx="10" ry="5.5" transform="rotate(-32 32 34)" fill="#fff" opacity="0.4" />
          <path d="M44 12 Q50 6 56 12 Z" fill="#14291E" />
          <path d="M52 11 C56 -2 70 -8 84 -6 C80 7 66 14 52 11Z" fill="#3F8A57" />
          <g v-if="f.cara" fill="#14291E">
            <ellipse cx="38" cy="52" rx="3.6" ry="5.4" />
            <ellipse cx="62" cy="52" rx="3.6" ry="5.4" />
            <path d="M43 64 Q50 71 57 64" fill="none" stroke="#14291E" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="28" cy="63" rx="5.5" ry="3.2" fill="#FFB199" opacity="0.8" />
            <ellipse cx="72" cy="63" rx="5.5" ry="3.2" fill="#FFB199" opacity="0.8" />
          </g>
        </svg>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.pe {
  position: relative;
  overflow: clip;
  min-height: clamp(30rem, 86svh, 50rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: var(--sec) var(--lab-edge) 0;
  background: var(--lab-bg);
  color: var(--lab-fg);
}

.pe-topo {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--lab-wrap);
  margin-inline: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--sp-4);
  font-size: var(--t-xs);
}
.pe-tag {
  justify-self: start;
  align-self: start;
  margin: 0;
  padding: 0.85rem 1rem;
  border: 1px solid var(--lab-line-2);
  color: var(--lab-dim);
}
.pe-tag > div { display: flex; gap: 1rem; margin-top: 0.35rem; }
.pe-tag-kana { padding-bottom: 0.4rem; margin-top: 0 !important; border-bottom: 1px solid var(--lab-line); }
.pe-tag dt { flex: none; width: 4.5rem; margin: 0; }
.pe-tag dd { margin: 0; color: var(--lab-fg); }
/* o espaço entre os links virou área de toque (27/11/2026): com gap eles
   tinham 18 px de altura, abaixo dos 24 px que o dedo precisa */
.pe-col { display: grid; gap: 0; align-content: start; font-size: var(--t-s); }
.pe-col-t { margin-bottom: 0.3rem; font-size: var(--t-xs); color: var(--lab-dim); }
.pe-col a { justify-self: start; padding-block: 0.4rem; transition: color 0.3s var(--ease); }
.pe-col a:hover { color: var(--lab-accent-txt); }
.pe-topo-link { margin-top: 0.4rem; }
@media (min-width: 900px) {
  .pe-topo { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; column-gap: clamp(3rem, 7vw, 7rem); }
}

/* o nome na largura da tela, cortado no pé: a página termina dentro dele */
.pe-marca {
  position: relative;
  z-index: 0;
  margin: 0 calc(var(--lab-edge) * -0.35);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: 27vw;
  line-height: 0.8;
  letter-spacing: -0.05em;
  white-space: nowrap;
  text-align: center;
  color: var(--lab-fg);
  transform: translateY(14%);
  user-select: none;
}

.pe-palco { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.pe-fruta {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  pointer-events: auto;
  touch-action: none;
  cursor: grab;
  will-change: transform;
}
.pe-fruta.is-pego { cursor: grabbing; }
.pe-fruta svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.25)); }

@media (max-width: 700px) {
  .pe { min-height: 0; gap: 7rem; }
  .pe-marca { font-size: 25vw; transform: translateY(8%); }
}
</style>
