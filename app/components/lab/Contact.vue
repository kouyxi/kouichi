<script setup lang="ts">
import { faqs, grupos } from '~/data/faqs'
import { waLink } from '~/data/contato'


// ---- Fecho v2 (27/11/2026) ----
// A página lembra o nome que a pessoa digitou na prévia do topo (useState
// compartilhado com o Intro) e mostra a mensagem que vai sair, editável.
// Ver exatamente o que será enviado tira o medo do "vou ter que explicar
// tudo" e do "vão me ligar"; o botão só abre o WhatsApp com esse texto.
const nomeTopo = useState('lab-nome', () => '')
const nomeLimpo = computed(() => nomeTopo.value.trim())
const msgPadrao = computed(() =>
  nomeLimpo.value
    ? `Oi, Kouichi! Quero a prévia do site de ${nomeLimpo.value}.`
    : 'Oi, Kouichi! Quero a prévia do site do meu negócio. Ele se chama '
)
const msg = ref('')
const editou = ref(false)
watchEffect(() => { if (!editou.value) msg.value = msgPadrao.value })
const waFinal = computed(() => waLink(msg.value.trim() || msgPadrao.value))
const waPergunta = waLink('Oi, Kouichi! Tenho uma dúvida sobre o site: ')
const porGrupo = grupos.map((g) => ({ ...g, itens: faqs.filter((f) => f.grupo === g.id) }))
const aberta = ref<string | null>(faqs[0]!.id)

function alternar(id: string) {
  aberta.value = aberta.value === id ? null : id
}

// Links #faq-<id> (o "Passo a passo e regras da garantia" do Serviços) abrem
// a pergunta certa, no clique e ao chegar na página com o endereço.
// A rolagem espera a sanfona terminar (0,35 s): a pergunta que fecha muda a
// altura de tudo abaixo, e rolar antes deixava a pergunta embaixo do menu.
function abrirDoHash(hash: string, rolar = false) {
  const id = hash.startsWith('#faq-') ? hash.slice(5) : ''
  if (!faqs.some((f) => f.id === id)) return false
  aberta.value = id
  if (rolar) {
    setTimeout(() => {
      const menos = matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById(`faq-${id}`)?.scrollIntoView({ behavior: menos ? 'auto' : 'smooth', block: 'start' })
    }, 380)
  }
  return true
}
function aoClicar(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a[href^="#faq-"]') as HTMLAnchorElement | null
  if (a && abrirDoHash(a.hash, true)) {
    e.preventDefault()
    history.replaceState(null, '', a.hash)
  }
}
function aoMudarHash() { abrirDoHash(location.hash, true) }
onMounted(() => {
  abrirDoHash(location.hash, true)
  document.addEventListener('click', aoClicar)
  window.addEventListener('hashchange', aoMudarHash)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', aoClicar)
  window.removeEventListener('hashchange', aoMudarHash)
})
</script>

<template>
  <section id="contato" class="ct">
    <div id="faq" class="ct-faq sec">
     <div class="sec-in ct-grade">
      <!-- coluna da esquerda presa na tela: título, a saída para o WhatsApp e
           a mikan pensando; a lista rola ao lado -->
      <div class="ct-lado">
        <p class="sec-rotulo">Dúvidas</p>
        <h2 class="sec-h2">O que todo mundo pergunta.</h2>
        <p class="ct-outra ct-outra-lado">
          Não achou a sua?
          <a :href="waPergunta" target="_blank" rel="noopener" data-track="wa_faq">Me pergunta no WhatsApp <span aria-hidden="true">→</span></a>
        </p>
        <div class="ct-mikan"><LabMikan pose="pensando" preguicoso /></div>
      </div>

      <div class="ct-grupos">
        <section v-for="g in porGrupo" :key="g.id" class="ct-grupo" :aria-labelledby="`faq-g-${g.id}`">
          <h3 :id="`faq-g-${g.id}`" class="ct-grupo-t">{{ g.t }}</h3>
          <ul class="ct-rows">
            <li v-for="f in g.itens" :id="`faq-${f.id}`" :key="f.id" class="ct-row" :class="{ 'is-open': aberta === f.id }">
              <button
                type="button"
                class="ct-q"
                :aria-expanded="aberta === f.id"
                :aria-controls="`lab-faq-${f.id}`"
                @click="alternar(f.id)"
              >
                <span class="ct-q-t">{{ f.q }}</span>
                <span class="ct-q-sign" aria-hidden="true" />
              </button>
              <!-- grid-template-rows 0fr → 1fr: a resposta abre deslizando, sem
                   medir altura em JS. Responde ao toque da pessoa, não ao scroll. -->
              <div :id="`lab-faq-${f.id}`" class="ct-a" :aria-hidden="aberta !== f.id" :inert="aberta !== f.id">
                <div class="ct-a-in">
                  <p>{{ f.a }}</p>
                  <ol v-if="f.passos" class="ct-passos">
                    <li v-for="p in f.passos" :key="p">{{ p }}</li>
                  </ol>
                  <p v-if="f.nota" class="ct-nota">{{ f.nota }}</p>
                </div>
              </div>
            </li>
          </ul>
        </section>
        <!-- no celular o convite vem depois das perguntas, não antes (27/11/2026) -->
        <p class="ct-outra ct-outra-fim">
          Não achou a sua?
          <a :href="waPergunta" target="_blank" rel="noopener" data-track="wa_faq_fim">Me pergunta no WhatsApp <span aria-hidden="true">→</span></a>
        </p>
      </div>
     </div>
    </div>

    <div class="ct-final">
      <div class="ct-fim-grade">
        <div class="ct-fim-texto">
          <p class="ct-kicker">Sem compromisso. Respondo no mesmo dia, eu mesmo.</p>
          <h2 class="ct-huge" :class="{ 'ct-huge-nome': nomeLimpo }">
            <template v-if="nomeLimpo">A prévia de <span class="ct-nome">{{ nomeLimpo }}</span> está a uma mensagem.</template>
            <template v-else>Sua prévia está a uma mensagem.</template>
          </h2>
          <!-- 27/11/2026: era o selo giratório, um 2º link de WhatsApp sem a
               mensagem montada, competindo com o botão do cartão. Agora as
               três garantias em texto, do lado do título. -->
          <ul class="ct-fatos">
            <li>Prévia grátis, com o nome do seu negócio</li>
            <li>Não gostou, não paga</li>
            <li>R$ 600 até o 5º cliente</li>
          </ul>
        </div>

        <!-- a mensagem que vai sair, editável; o botão só abre o WhatsApp -->
        <div class="ct-zap">
          <div class="ct-zap-topo">
            <img src="/img/kouichi-rosto.webp" alt="" width="40" height="40" loading="lazy" />
            <span><strong>Victor Kouichi</strong><small>responde no mesmo dia</small></span>
            <div class="ct-mikan-fim" aria-hidden="true"><LabMikan pose="comemorando" preguicoso /></div>
          </div>
          <label class="ct-zap-rot" for="ct-msg">Sua mensagem</label>
          <textarea
            id="ct-msg"
            data-clarity-mask="true"
            v-model="msg"
            class="ct-zap-campo"
            rows="3"
            maxlength="500"
            @input="editou = true"
          />
          <a :href="waFinal" target="_blank" rel="noopener" data-track="wa_final" class="ct-zap-enviar">
            <WaIcon :size="18" />
            Pedir minha prévia
          </a>
          <ul class="ct-zap-risco">
            <li>Prévia grátis</li>
            <li>Não gostou, não paga</li>
            <li>Abre o seu WhatsApp com esse texto</li>
          </ul>
        </div>
      </div>

    </div>

    <LabPe />
  </section>
</template>

<style scoped>
.ct { background: var(--lab-bg); color: var(--lab-fg); }

/* ---- FAQ ---- */
.ct-rows { margin-top: var(--sp-4); border-top: 1px solid var(--lab-line); }
.ct-row { border-bottom: 1px solid var(--lab-line); }
.ct-q {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-3) 0;
  color: inherit;
  text-align: left;
}
.ct-q-t {
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  font-size: var(--t-1);
  line-height: 1.25;
  letter-spacing: -0.01em;
}
.ct-q-sign {
  position: relative;
  width: 15px;
  height: 15px;
  flex: none;
}
.ct-q-sign::before,
.ct-q-sign::after {
  content: '';
  position: absolute;
  background: var(--lab-fg);
  transition: transform 0.35s var(--ease), opacity 0.35s var(--ease);
}
.ct-q-sign::before { inset: 50% 0 auto 0; height: 1.5px; transform: translateY(-50%); }
.ct-q-sign::after { inset: 0 50% 0 auto; width: 1.5px; transform: translateX(50%); }
.ct-row.is-open .ct-q-sign::after { transform: translateX(50%) scaleY(0); opacity: 0; }
.ct-row.is-open .ct-q-sign::before { background: var(--lab-accent); }

.ct-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s var(--ease);
}
.ct-row.is-open .ct-a { grid-template-rows: 1fr; }
.ct-a-in { overflow: hidden; }
.ct-a p { max-width: 40rem; padding-bottom: var(--sp-3); line-height: 1.62; color: var(--lab-dim); }
@media (prefers-reduced-motion: reduce) { .ct-a { transition: none; } }

/* ---- finale ---- */
.ct-final {
  background: var(--lab-bg);
  color: var(--lab-fg);
  min-height: min(100svh, 48rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--sp-4);
  padding: var(--sec) var(--lab-edge);
  border-top: 1px solid var(--lab-line);
  /* clip, não hidden: hidden vira contêiner de rolagem e a animação de
     visão do convite passava a seguir ele, que nunca rola */
  overflow: clip;
  position: relative;
}
.ct-final > * { width: 100%; max-width: var(--lab-wrap); margin-inline: auto; }
.ct-kicker { font-size: var(--t-s); font-weight: 500; color: var(--lab-dim); }
.ct-fim-grade { display: grid; gap: var(--sp-4); align-items: end; }
@media (min-width: 1000px) {
  .ct-fim-grade { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); column-gap: clamp(2.5rem, 5vw, 5rem); }
}
.ct-huge {
  margin-top: var(--sp-2);
  font-family: var(--font-display);
  font-weight: var(--w-display, 500);
  /* até o tamanho do título do topo (27/11): maior, ele gritava mais que a
     promessa e empurrava o cartão da mensagem */
  font-size: clamp(2.4rem, 5.8vw, 5.4rem);
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
  transform-origin: left bottom;
}
.ct-huge-nome { font-size: clamp(2.2rem, 4.8vw, 4.6rem); }
.ct-nome { color: var(--lab-accent-txt); overflow-wrap: anywhere; }
/* O título cresce enquanto sobe: o último gesto da página é a chamada
   ficando grande demais pra ser ignorada. Ligado à rolagem, sem JS. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .ct-huge { animation: ctCresce linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
  }
}
@keyframes ctCresce { from { transform: translateY(8%) scale(0.86); } }

/* ---- a mensagem ---- */
.ct-zap {
  position: relative;
  display: grid;
  gap: 0.75rem;
  padding: 1.1rem;
  border-radius: 18px;
  background: #FFFFFF;
  box-shadow: 0 1px 2px rgba(18, 18, 18, 0.06), 0 24px 48px -24px rgba(18, 18, 18, 0.3);
}
.ct-zap-topo { display: flex; align-items: center; gap: 0.7rem; }
.ct-zap-topo img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
.ct-zap-topo span { display: grid; line-height: 1.25; font-size: var(--t-s); }
.ct-zap-topo small { color: #2E7D4F; font-size: var(--t-xs); }
.ct-mikan-fim { position: absolute; right: 0.4rem; top: -4.6rem; width: 6.5rem; aspect-ratio: 1; pointer-events: none; }
.ct-zap-rot { font-size: var(--t-xs); font-weight: 500; color: var(--lab-dim); }
.ct-zap-campo {
  width: 100%;
  min-height: 5.6rem;
  resize: none; /* a alça de canto é ruído, e no celular nem funciona */
  padding: 0.8rem 0.95rem;
  border: 1px solid var(--lab-line-2);
  border-radius: 12px 12px 12px 4px;
  background: #F3F3F1;
  color: var(--lab-fg);
  font: inherit;
  font-size: 1rem;
  line-height: 1.5;
}
.ct-zap-campo:focus-visible { outline: 2px solid #C2501B; outline-offset: 2px; }
.ct-zap-enviar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 3.25rem;
  border-radius: 6px;
  background: #C2501B;
  color: #FFFFFF;
  font-weight: 500;
  font-size: 1.0625rem;
  transition: background-color 0.2s ease-out, transform 0.15s ease-out;
}
.ct-zap-enviar:hover { background: #A9441A; }
.ct-zap-enviar:active { transform: translateY(1px); }
.ct-zap-risco {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.9rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--t-xs);
  color: var(--lab-dim);
}
.ct-zap-risco li::before { content: '✓'; margin-right: 0.3rem; color: #2E7D4F; font-weight: 700; }

.ct-fatos { display: grid; gap: 0.5rem; margin: var(--sp-3) 0 0; padding: 0; list-style: none; font-size: 1.0625rem; }
.ct-fatos li { display: flex; align-items: center; gap: 0.6rem; }
.ct-fatos li::before { content: ''; flex: none; width: 0.5rem; height: 0.5rem; border-radius: 50%; background: #E8631F; }
@media (max-width: 999px) { .ct-fatos { display: none; } }
/* no celular a mikan, que fica em cima do cartão, encostava no fim do título */
@media (max-width: 899px) { .ct .ct-zap { margin-top: 2.75rem; } }

/* ---- Dúvidas v2 (27/11/2026): dois grupos, título preso à esquerda ---- */
.ct .ct-grade { gap: var(--sp-4); }
.ct-lado { position: relative; display: grid; gap: var(--sp-2); align-content: start; }
.ct-lado .sec-rotulo { position: static; }
.ct-outra { margin-top: var(--sp-1); color: var(--lab-dim); }
.ct-outra a {
  color: var(--lab-fg);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--lab-accent);
  text-underline-offset: 0.2em;
  text-decoration-thickness: 1.5px;
}
.ct-outra a:hover { color: var(--lab-accent-txt); }
.ct-outra a { display: inline-block; padding-block: 0.35rem; }
.ct-outra-fim { display: none; }
@media (max-width: 899px) {
  .ct-outra-lado { display: none; }
  .ct-outra-fim { display: block; margin: 0; }
}
/* no celular a mikan fica no canto, ao lado do rótulo */
.ct-mikan { position: absolute; top: -1.2rem; right: 0; width: 5.5rem; aspect-ratio: 1; }
.ct-grupos { display: grid; gap: var(--sp-4); }
.ct-grupo-t {
  font-size: var(--t-s);
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--lab-dim);
}
.ct-grupo .ct-rows { margin-top: var(--sp-1); }
.ct-row { scroll-margin-top: 6rem; }
.ct-passos {
  display: grid;
  gap: 0.4rem;
  max-width: 40rem;
  margin: 0 0 var(--sp-2);
  padding-left: 1.4rem;
  line-height: 1.55;
  color: var(--lab-dim);
}
.ct-passos li::marker { color: var(--lab-accent-txt); font-weight: 600; }
.ct-a .ct-a-in > p:has(+ .ct-passos) { padding-bottom: var(--sp-2); }
.ct-a p.ct-nota {
  padding: 0.7rem 0.9rem;
  margin-bottom: var(--sp-3);
  border-radius: 10px;
  background: #E6EFE8;
  color: #14291E;
  font-size: var(--t-s);
}
@media (min-width: 900px) {
  .ct .ct-grade {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: clamp(2.5rem, 6vw, 6rem);
    align-items: start;
  }
  .ct-lado { position: sticky; top: 6rem; }
  .ct-mikan { position: static; width: clamp(7rem, 11vw, 10rem); margin: var(--sp-2) 0 0 -0.75rem; }
}
</style>
