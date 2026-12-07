<script setup lang="ts">
import { waLink } from '~/data/contato'

// A prévia (07/12/2026, home B): o navegador que estava escondido no topo
// virou seção própria e engoliu o "Como funciona". À esquerda a pessoa
// escreve o nome do negócio e vê o site mudar; à direita, os três passos
// que vêm depois. Os cartões da história (WhatsApp, Pix, celular) saíram:
// eram os mesmos três passos desenhados.

type Ramo = {
  id: string
  label: string
  exemplo: string
  foto: string
  recorte?: boolean
  titulo: string
  sub: string
  cta: string
  fundo: string
  tinta: string
  destaque: string
}

// Três ramos de quem compra. As cores são do mini-site do cliente, não da
// Kouichi: mostram que cada negócio sai com a cara dele.
const ramos: Ramo[] = [
  {
    // a toalha, a demo de pet shop (toalha-demo.pages.dev)
    id: 'pet', label: 'Pet shop', exemplo: 'toalha', foto: '/img/previa/toalha-cliente.webp', recorte: true,
    titulo: 'Chega sujo. Volta de toalha.',
    sub: 'Banho e tosa com busca em casa. Você marca pelo WhatsApp.',
    cta: 'Agendar banho', fundo: '#F7E3C9', tinta: '#1E1C1B', destaque: '#E4572E'
  },
  {
    // a Matiz, a demo de clínica de implante (matiz-demo.pages.dev)
    id: 'dentista', label: 'Dentista', exemplo: 'matiz', foto: '/img/previa/matiz-museu.webp',
    titulo: 'Implante com calma e com plano.',
    sub: 'Na primeira consulta você faz a tomografia e sai com o plano por escrito.',
    cta: 'Agendar avaliação', fundo: '#E3D9D3', tinta: '#1E2733', destaque: '#D93A4A'
  },
  {
    id: 'clinica', label: 'Clínica', exemplo: 'Espaço Viver Bem', foto: '/img/previa/clinica.webp',
    titulo: 'Atendimento sem pressa, com hora marcada.',
    sub: 'Conheça a equipe, os tratamentos e marque pelo WhatsApp.',
    cta: 'Falar com a recepção', fundo: '#F4ECEE', tinta: '#2A1218', destaque: '#84354D'
  }
]

// useState: o topo e o fecho da página leem o mesmo nome e ramo
const nome = useState('lab-nome', () => '')
const ramoId = useState('lab-ramo', () => 'pet')

const ramo = computed(() => ramos.find((r) => r.id === ramoId.value) ?? ramos[0]!)
const nomeMostrado = computed(() => nome.value.trim() || ramo.value.exemplo)
const slug = computed(() =>
  nomeMostrado.value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '') || 'seunegocio'
)
const waPrevia = computed(() =>
  waLink(`Oi, Kouichi! Quero ver a prévia do site de ${nomeMostrado.value} (${ramo.value.label.toLowerCase()}).`)
)

// Link de prospecção (28/11/2026): ?nome=Sorriso%20Leve já traz o nome do lead
// digitado no exemplo e no botão do WhatsApp. Lido só depois que o Nuxt
// hidrata: antes disso o estado voltava para o '' da página pré-gerada.
onNuxtReady(() => {
  const q = new URLSearchParams(location.search).get('nome')
  if (q && q.trim()) nome.value = q.trim().slice(0, 40)
})

// "Metade" em vez de "R$ 300": depois do 5º cliente o preço muda e o texto
// continua certo. O prazo conta da aprovação, como no topo.
const passos = [
  { ic: 'balao', quando: 'hoje', t: 'Você me chama no WhatsApp', d: 'Só preciso do nome e do que você faz. Logo e fotos, se tiver.', paga: 'R$ 0' },
  { ic: 'janela', quando: 'em seguida', t: 'Você vê a prévia', d: 'O seu site funcionando num link, no seu celular, já com o seu nome.', paga: 'Metade, se aprovar' },
  { ic: 'globo', quando: '5 a 15 dias úteis', t: 'Seu site no ar', d: 'Rápido no celular, com o WhatsApp à vista e duas rodadas de ajuste.', paga: 'A outra metade' }
]
</script>

<template>
  <section id="previa" class="pv sec claro cap-abre" aria-labelledby="pv-h">
    <div class="sec-in">
      <header v-reveal class="cab">
        <div>
          <p class="sec-rotulo">a prévia · como funciona</p>
          <h2 id="pv-h" class="sec-h2">Escreva o nome do seu negócio <span class="tom">na barra.</span></h2>
        </div>
        <p class="cab-p">É assim que a prévia chega: o seu site funcionando num link. Gostou, paga e eu publico. Se não, não deve nada.</p>
      </header>

      <div class="pv-grade">
        <div v-reveal class="pv-palco" :class="{ 'tem-nome': !!nome.trim() }">
          <label for="pv-nome" class="pv-balao">escreva aqui ↓</label>

          <div class="pv-nav">
            <div class="pv-abas" role="group" aria-label="Tipo de negócio">
              <span class="pv-luzes" aria-hidden="true"><i /><i /><i /></span>
              <button
                v-for="r in ramos"
                :key="r.id"
                type="button"
                class="pv-aba"
                :aria-pressed="r.id === ramoId"
                :data-track="`previa_ramo_${r.id}`"
                @click="ramoId = r.id"
              >
                <i class="pv-fav" :style="{ background: r.destaque }" aria-hidden="true" />{{ r.label }}
              </button>
            </div>

            <div class="pv-barra">
              <div class="pv-omni">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></svg>
                <input
                  id="pv-nome"
                  v-model="nome"
                  data-clarity-mask="true"
                  type="text"
                  autocomplete="organization"
                  maxlength="40"
                  :placeholder="`Ex.: ${ramo.exemplo}`"
                />
                <span class="pv-dominio" aria-hidden="true">{{ slug }}.com.br</span>
              </div>
            </div>

            <div class="pv-tela" aria-live="polite" :style="{ background: ramo.fundo, color: ramo.tinta }">
              <div v-if="ramo.id === 'pet'" class="tl-pagina">
                <span class="tl-aviso">Pet shop fictício. Site de demonstração do <u>Kouichi Studio</u>.</span>
                <div class="tl-nav">
                  <span class="tl-marca"><img src="/img/previa/toalha-avatar.webp" alt="" width="120" height="87" class="tl-cao" />{{ nomeMostrado }}</span>
                  <span class="tl-links" aria-hidden="true"><span>Como é o banho</span><span>Preços</span><span>Clientes</span><span>Onde fica</span></span>
                  <span class="tl-btn tl-btn-p">Agendar pelo WhatsApp</span>
                </div>
                <div class="tl-corpo">
                  <span class="tl-servico">Banho e tosa para cachorro no Setor Bueno, Goiânia</span>
                  <span class="tl-palco">
                    <span class="tl-frase tl-antes">Chega <br />sujo.</span>
                    <span class="tl-disco"><img :src="ramo.foto" alt="" width="260" height="303" decoding="async" /></span>
                    <span class="tl-frase tl-depois">Volta de <br />toalha.</span>
                  </span>
                  <span class="tl-btn">Agendar pelo WhatsApp</span>
                </div>
                <span class="tl-faixa" aria-hidden="true" />
              </div>
              <div v-else-if="ramo.id === 'dentista'" class="mz-pagina">
                <span class="mz-aviso">Clínica fictícia. Site de demonstração do <u>Kouichi Studio</u>.</span>
                <span class="mz-janela">
                  <span class="mz-trilho">
                    <span class="mz-atrio">
                      <img :src="ramo.foto" alt="" width="1672" height="941" decoding="async" class="mz-cena" />
                      <span class="mz-vinil">
                        <span class="mz-olho">Implante e estética dental<br />Setor Marista, Goiânia</span>
                        <span class="mz-t">Implante <br />com calma <br />e com <br />plano.</span>
                        <span class="mz-sub">Na primeira consulta você faz a tomografia e sai com o plano por escrito. A decisão você toma depois, em casa.</span>
                      </span>
                    </span>
                  </span>
                  <span class="mz-marca">{{ nomeMostrado }}</span>
                  <span class="mz-doca" aria-hidden="true">
                    <span class="mz-planta"><i class="is-aqui" /><i /><i /><i /><i /><i /><i /></span>
                    <span class="mz-btn">Agendar avaliação</span>
                  </span>
                </span>
              </div>
              <template v-else>
                <div class="pv-tela-nav">
                  <span class="pv-marca">{{ nomeMostrado }}</span>
                  <span class="pv-links" aria-hidden="true"><span>Serviços</span><span>Sobre</span><span>Contato</span></span>
                </div>
                <div class="pv-tela-corpo">
                  <div class="pv-tela-txt">
                    <span class="pv-titulo">{{ ramo.titulo }}</span>
                    <span class="pv-tela-sub">{{ ramo.sub }}</span>
                    <span class="pv-botao" :style="{ background: ramo.destaque }">{{ ramo.cta }}</span>
                  </div>
                  <img :key="ramo.id" :src="ramo.foto" alt="" class="pv-foto" :class="{ 'is-recorte': ramo.recorte }" width="400" height="460" decoding="async" />
                </div>
              </template>
            </div>
          </div>
        </div>

        <ol class="pv-passos">
          <li v-for="(p, i) in passos" :key="p.t" v-reveal="{ delay: 120 + i * 110 }" class="pv-passo placa">
            <!-- ícones em pérola, o mesmo material do símbolo (ChatGPT, 07/12/2026) -->
            <img class="pv-ic" :src="`/img/icones/ic-${p.ic}.webp`" alt="" width="240" height="240" loading="lazy" decoding="async" />
            <p class="pv-quando">0{{ i + 1 }} · {{ p.quando }}</p>
            <h3 class="pv-t">{{ p.t }}</h3>
            <p class="pv-d">{{ p.d }}</p>
            <p class="pv-paga"><span>você paga</span><b :class="{ 'is-zero': i === 0 }">{{ p.paga }}</b></p>
          </li>
        </ol>
      </div>

      <div class="pv-fecho">
        <a :href="waPrevia" target="_blank" rel="noopener" data-track="wa_previa" class="botao">Quero essa prévia</a>
        <p>Não gostou da prévia? Não paga. Encerramos ali.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pv { position: relative; }
.pv-grade {
  display: grid;
  gap: var(--sp-3);
  margin-top: var(--sp-4);
}
@media (min-width: 1000px) {
  .pv-grade { grid-template-columns: minmax(0, 1fr) minmax(16rem, 22rem); align-items: start; }
}
.pv-palco { position: relative; min-width: 0; }

.pv-passos { display: grid; gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
@media (min-width: 1000px) { .pv-passos { margin-top: 2.15rem; } }
.pv-passo { display: grid; gap: 0.45rem; padding: 1.1rem 1.25rem; }
/* o fundo do render é noite: em lighten ele some na placa, que é mais clara */
.pv-ic { position: absolute; top: 0.5rem; right: 0.6rem; width: 4rem; height: 4rem; mix-blend-mode: lighten; pointer-events: none; }
.pv-passo :is(.pv-quando, .pv-t) { padding-right: 4rem; }
.pv-quando { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.pv-t { font-size: 1.125rem; font-weight: 500; letter-spacing: -0.015em; }
.pv-d { font-size: 0.92rem; line-height: 1.5; color: var(--lab-dim); }
.pv-paga {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.35rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--lab-line-2);
  font-size: 0.875rem;
}
.pv-paga span { font-family: var(--font-mono); font-size: 0.8125rem; color: var(--lab-dim); }
.pv-paga b { font-weight: 500; text-align: right; }
.pv-paga b.is-zero { color: var(--lab-accent); }

.pv-fecho { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; margin-top: var(--sp-4); }
.pv-fecho p { font-size: 0.95rem; color: var(--lab-dim); }

/* ---------- o navegador (veio do topo) ---------- */
/* o rótulo do campo: rótulo mono acima do navegador, tocar nele foca a barra */
.pv-balao {
  display: block;
  margin-bottom: 0.9rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-transform: lowercase;
  color: var(--lab-dim);
  cursor: text;
  transition: opacity 0.3s ease-out;
}
.tem-nome .pv-balao { opacity: 0.5; }

.pv-nav {
  position: relative;
  z-index: 2;
  background: #E6E6E2;
  border: 1px solid #2E3346;
  border-radius: 12px;
  overflow: hidden;
}
.pv-abas { display: flex; align-items: flex-end; gap: 0.2rem; padding: 0.5rem 0.6rem 0; }
.pv-luzes { display: flex; gap: 0.4rem; align-self: center; margin: 0 0.75rem 0.3rem 0.35rem; }
.pv-luzes i { width: 0.7rem; height: 0.7rem; border-radius: 50%; background: #C9CDD6; }
.pv-aba {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  min-width: 0;
  padding: 0 1rem;
  border-radius: 10px 10px 0 0;
  background: transparent;
  color: #4A4A45;
  font-size: 0.86rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.18s ease-out, color 0.18s ease-out;
}
.pv-aba:hover { background: rgba(250, 250, 248, 0.55); color: #121212; }
.pv-aba[aria-pressed='true'] { background: #FAFAF8; color: #121212; }
.pv-aba:focus-visible { outline: 2px solid #234D63; outline-offset: -2px; }
.pv-fav { width: 0.7rem; height: 0.7rem; flex: none; border-radius: 3px; }

.pv-barra { padding: 0.5rem 0.6rem 0.6rem; background: #FAFAF8; border-bottom: 1px solid rgba(18, 18, 18, 0.08); }
.pv-omni {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 2.9rem;
  padding: 0 0.6rem 0 1rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: #EEEEEA;
  color: #6B6B66;
  transition: background-color 0.2s ease-out, border-color 0.2s ease-out, box-shadow 0.2s ease-out;
}
.pv-omni:hover { background: #E8E8E4; }
.pv-omni:focus-within { background: #FFFFFF; border-color: #234D63; box-shadow: 0 0 0 3px rgba(169, 200, 216, 0.55); }
.pv-omni input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none; /* o anel fica na barra inteira, em :focus-within */
  background: transparent;
  color: #121212;
  font: inherit;
  font-size: 1rem; /* 16px: abaixo disso o iPhone dá zoom ao tocar */
}
.pv-omni input::placeholder { color: #85857F; }
.pv-dominio {
  flex: none;
  max-width: 42%;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.06);
  color: #3D3D39;
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; /* fonte do sistema: a Geist Mono baixava 1 arquivo só para este rótulo */
  font-size: 0.74rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pv-tela { transition: background-color 0.3s ease-out, color 0.3s ease-out; }
.pv-tela-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem clamp(1.1rem, 3vw, 2.5rem);
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
}
.pv-marca { font-size: 0.95rem; font-weight: 600; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.pv-links { display: flex; gap: 1.25rem; font-size: 0.8rem; opacity: 0.7; }
.pv-tela-corpo {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  /* altura fixa: a foto preenche, não estica o site */
  height: clamp(17rem, 27vw, 22rem);
}
.pv-tela-txt {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.9rem;
  padding: clamp(1.25rem, 3vw, 2.5rem);
  min-width: 0;
}
.pv-titulo { font-size: clamp(1.45rem, 3vw, 2.6rem); line-height: 1.04; font-weight: 600; letter-spacing: -0.035em; }
.pv-tela-sub { max-width: 34ch; font-size: clamp(0.84rem, 1.15vw, 0.98rem); line-height: 1.5; opacity: 0.82; }
.pv-botao {
  align-self: flex-start;
  margin-top: 0.3rem;
  padding: 0.7rem 1rem;
  border-radius: 6px;
  color: #FFFFFF;
  font-size: 0.86rem;
  font-weight: 600;
  transition: background-color 0.3s ease-out;
}
.pv-foto { width: 100%; height: 100%; min-height: 0; object-fit: cover; object-position: center 25%; }
.pv-foto.is-recorte { object-fit: contain; object-position: center bottom; padding-top: 1rem; }



/* ---------- Pet shop: o topo da toalha em miniatura ----------
   Medidas tiradas do topo real (toalha-demo.pages.dev, 1440 px) e reduzidas.
   Figtree 900 apertada é a letra da marca dela. */
.tl-pagina, .tl-marca, .tl-frase, .tl-btn, .tl-aviso { font-family: 'Figtree', system-ui, sans-serif; }
.pv-tela:has(.tl-pagina) { overflow: hidden; }
.tl-pagina { position: relative; display: block; }
.tl-aviso {
  display: block;
  padding: 0.4rem 1rem;
  background: #1E1C1B;
  color: #FBF1E2;
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
}
.tl-aviso u { color: #F0A830; text-underline-offset: 0.15em; }
.tl-nav {
  display: flex;
  align-items: flex-end;
  gap: clamp(0.9rem, 2.2vw, 1.8rem);
  padding: 0.55rem clamp(1rem, 3vw, 2.2rem) 0.75rem;
}
.tl-marca {
  position: relative;
  display: inline-block;
  max-width: 13em;
  padding-top: 1.15rem;
  font-size: 1.3rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.055em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* o caramelo espia por cima da palavra, com as patas nas letras */
.tl-cao { position: absolute; top: 0; left: 0.75em; width: 2.1rem; height: auto; }
.tl-links { display: flex; gap: clamp(0.7rem, 1.6vw, 1.3rem); padding-bottom: 0.1rem; font-size: 0.78rem; font-weight: 800; color: #6B5446; white-space: nowrap; }
.tl-btn {
  align-self: center;
  padding: 0.55rem 1.05rem;
  border-radius: 999px;
  background: #E4572E;
  color: #FBF1E2;
  font-size: 0.82rem;
  font-weight: 800;
  white-space: nowrap;
  box-shadow: 0 2px 0 #1E1C1B;
}
.tl-btn-p { margin-left: auto; font-size: 0.74rem; padding: 0.45rem 0.9rem; }
.tl-corpo { display: grid; justify-items: center; gap: 0.7rem; padding: 0.4rem 1rem 1.2rem; text-align: center; }
.tl-servico { font-size: clamp(0.78rem, 1.1vw, 0.95rem); font-weight: 600; color: #6B5446; }
.tl-palco { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: clamp(0.8rem, 1.8vw, 1.5rem); width: 100%; }
.tl-frase { font-weight: 900; line-height: 0.92; letter-spacing: -0.045em; color: #1E1C1B; }
.tl-palco .tl-frase { font-size: clamp(1.9rem, 4.6vw, 3.6rem); }
.tl-antes { text-align: right; }
.tl-depois { text-align: left; }
.tl-disco { position: relative; display: block; width: clamp(9rem, 15vw, 12.5rem); aspect-ratio: 1; border-radius: 50%; background: #F0A830; overflow: hidden; }
.tl-disco img { position: absolute; left: 50%; bottom: 0; width: 74%; height: auto; transform: translateX(-50%); }
.tl-faixa { display: block; height: 1.6rem; background: url('/img/previa/toalha-faixa.jpg') 0 0 / auto 100% repeat-x; }
/* o miolo (frase, disco, frase, botão) fica no meio da tela, entre a marca e a faixa */
@media (max-width: 900px) { .tl-links { display: none; } }

/* ---------- Dentista: a entrada da Matiz em miniatura ----------
   Medidas tiradas da entrada real (matiz-demo.pages.dev, 1440 × 900), onde
   tudo é desenhado em u = 1% da altura da tela. Aqui a janela é 16:10 e
   1u = 0,625cqw. General Sans 600 apertada é a letra da marca dela. */
.mz-pagina, .mz-aviso, .mz-t, .mz-olho, .mz-btn { font-family: 'General Sans', system-ui, sans-serif; }
.mz-pagina { display: block; }
.mz-aviso {
  display: block;
  padding: 0.4rem 1rem;
  background: #1E2733;
  color: #FFFFFF;
  font-size: 0.68rem;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
}
.mz-aviso u { text-underline-offset: 0.15em; }
.mz-janela { position: relative; display: block; aspect-ratio: 16 / 9.6; overflow: hidden; container-type: inline-size; background: #E3D9D3; color: #1E2733; }
.mz-trilho { position: absolute; inset: 0 auto 0 0; display: flex; width: max-content; }
/* a cena é mais larga que a tela, como no site: 222u de 160 */
.mz-atrio { position: relative; flex: none; width: 138.8cqw; overflow: hidden; }
.mz-cena { position: absolute; left: 0; bottom: 0; width: auto; max-width: none; height: 125%; }
.mz-vinil { position: absolute; left: 15.6cqw; top: 8.6cqw; display: grid; gap: 1.4cqw; width: 34cqw; justify-items: start; }
.mz-olho { font-size: max(0.5rem, 1.1cqw); font-weight: 600; line-height: 1.3; }
.mz-t { font-weight: 600; font-size: 6.35cqw; line-height: 0.93; letter-spacing: -0.045em; }
.mz-sub { max-width: 21cqw; font-size: max(0.5rem, 1.28cqw); font-weight: 500; line-height: 1.38; }
/* o que não anda: a marca e a planta com o botão */
.mz-marca {
  position: absolute;
  left: 2.8cqw;
  top: 1.6cqw;
  max-width: 60cqw;
  font-size: max(1rem, 2.9cqw);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.05em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mz-doca {
  position: absolute;
  left: 50%;
  bottom: 2.2cqw;
  display: flex;
  align-items: center;
  gap: 1.6cqw;
  padding: 0.7cqw;
  padding-left: 1.4cqw;
  border-radius: 1.6cqw;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 0.6cqw 2cqw rgba(30, 39, 51, 0.16);
  transform: translateX(-50%);
}
.mz-planta { display: flex; align-items: flex-end; gap: 0.25cqw; height: 2.6cqw; }
.mz-planta i { width: 1.9cqw; height: 70%; border: 1.5px solid #1E2733; border-radius: 0.25cqw; }
.mz-planta i:nth-child(1) { height: 100%; }
.mz-planta i:nth-child(2), .mz-planta i:nth-child(4) { width: 2.8cqw; }
.mz-planta i:nth-child(5) { height: 90%; }
.mz-planta i.is-aqui { background: #A9BCD0; }
.mz-btn { padding: 0.9cqw 1.9cqw; border-radius: 1.1cqw; background: #D93A4A; color: #FFFFFF; font-size: max(0.55rem, 1.25cqw); font-weight: 600; white-space: nowrap; }
/* tela estreita: a miniatura fica em pé, como o site no celular */
@media (max-width: 640px) {
  .mz-janela { aspect-ratio: 4 / 5; }
  .mz-trilho { position: static; display: block; width: auto; height: 100%; }
  .mz-atrio { display: block; width: auto; height: 100%; }
  .mz-cena {
    left: 0; width: 100%; height: 62%; object-fit: cover; object-position: 55% 100%;
    -webkit-mask-image: linear-gradient(transparent 6%, #000 36%);
    mask-image: linear-gradient(transparent 6%, #000 36%);
  }
  .mz-vinil { position: relative; left: auto; top: auto; width: auto; gap: 0.5rem; padding: 3.4rem 1rem 0; }
  .mz-olho { font-size: 0.72rem; }
  .mz-t { font-size: 2.5rem; }
  .mz-t br:nth-of-type(3) { display: none; }
  .mz-sub { max-width: 30ch; font-size: 0.82rem; }
  .mz-marca { left: 1rem; top: 0.8rem; font-size: 1.5rem; max-width: calc(100% - 2rem); }
  .mz-doca { bottom: 0.8rem; gap: 0.5rem; padding: 0.3rem; border-radius: 0.8rem; }
  .mz-planta { display: none; }
  .mz-btn { padding: 0.55rem 1.4rem; border-radius: 0.6rem; font-size: 0.8rem; }
}
@media (max-width: 640px) {
  .tl-palco { grid-template-columns: 1fr; justify-items: center; gap: 0.5rem; }
  .tl-palco .tl-frase { font-size: 2rem; text-align: center; }
  .tl-palco .tl-frase br { display: none; }
  .tl-btn-p { display: none; }
}

@media (max-width: 640px) {
  .pv-luzes, .pv-links, .pv-dominio { display: none; }
  .pv-abas { padding: 0.4rem 0.4rem 0; }
  .pv-aba { flex: 1 1 0; justify-content: center; padding: 0 0.4rem; font-size: 0.82rem; gap: 0.4rem; }
  .pv-tela-corpo { grid-template-columns: 1fr; height: auto; }
  .pv-foto { height: 12rem; }
  .pv-foto.is-recorte { height: 13rem; }
}
</style>
