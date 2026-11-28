<script lang="ts">
// A mikan como personagem do topo. As imagens das poses ainda estão sendo
// feitas; enquanto MIKAN_PRONTA for false, quem aparece é a marca (o SVG da
// MikanMark) grande, e a pose só muda o jeito como ela se mexe. Quando os
// arquivos chegarem em public/img/mikan/{pose}.webp, é virar para true.
export const MIKAN_PRONTA = true

export type MikanPose = 'oi' | 'digitando' | 'pronto' | 'comemorando' | 'pensando'
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{ pose?: MikanPose; preguicoso?: boolean }>(), { pose: 'oi', preguicoso: false })
const pronta = MIKAN_PRONTA

// 27/11/2026: a mikan aparece com 110 a 220 px; o arquivo de 640 px sobrava
// no celular. A de 320 px atende o celular em 2x; o computador em 2x pega a
// de 640.
const TAMANHOS = '(min-width: 900px) 220px, 130px'
const conjunto = (p: string) => `/img/mikan/${p}-320.webp 320w, /img/mikan/${p}.webp 640w`

// As cinco poses somam ~64 KB; carregar todas depois da primeira evita que a
// troca de pose fique piscando em branco enquanto a próxima baixa.
onMounted(() => {
  if (!pronta || props.preguicoso) return
  for (const p of ['digitando', 'pronto', 'comemorando', 'pensando']) {
    const img = new Image()
    img.sizes = TAMANHOS
    img.srcset = conjunto(p)
  }
})
</script>

<template>
  <!-- Enfeite: quem lê com leitor de tela já tem tudo no texto e no cartão. -->
  <div class="mk" :data-pose="pose" aria-hidden="true">
    <Transition name="mk" mode="out-in">
      <img
        v-if="pronta"
        :key="pose"
        :src="`/img/mikan/${pose}.webp`"
        :srcset="conjunto(pose)"
        :sizes="TAMANHOS"
        alt=""
        width="400"
        height="400"
        class="mk-arte"
        decoding="async"
        :loading="props.preguicoso ? 'lazy' : undefined"
      />
      <div v-else :key="pose" class="mk-arte mk-provisoria">
        <MikanMark class="mk-svg" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.mk { width: 100%; height: 100%; }
.mk-arte { display: block; width: 100%; height: 100%; object-fit: contain; }
/* Desde 27/11/2026 as imagens são recortadas, com fundo transparente e a
   sombra como transparência (recorte feito a partir de identidade/mikan-originais,
   desfazendo a mistura com o papel). Funcionam sobre papel com textura e
   sobre cor. As versões antigas, com papel embutido, ficaram no scratchpad. */
.mk-provisoria { color: #14291E; }
.mk-svg { width: 100%; height: 100%; --clay: #E8631F; }

/* troca de pose: some encolhendo e volta crescendo, rápido */
.mk-enter-active, .mk-leave-active { transition: transform 0.2s cubic-bezier(0.22, 0.7, 0.2, 1), opacity 0.2s cubic-bezier(0.22, 0.7, 0.2, 1); }
.mk-enter-from, .mk-leave-to { opacity: 0; transform: scale(0.86); }

/* Enquanto não há arte, a pose vira movimento da própria marca. */
@media (prefers-reduced-motion: no-preference) {
  .mk[data-pose='oi'] .mk-provisoria { animation: mkOi 1.1s 0.5s cubic-bezier(0.22, 0.7, 0.2, 1) both; transform-origin: 50% 90%; }
  .mk[data-pose='digitando'] .mk-provisoria { animation: mkDigita 0.36s ease-in-out infinite alternate; }
  .mk[data-pose='comemorando'] .mk-provisoria { animation: mkPulo 0.6s cubic-bezier(0.22, 0.7, 0.2, 1) 2; }
  .mk[data-pose='pensando'] .mk-provisoria { transform: rotate(-8deg); }
}
@keyframes mkOi {
  0% { transform: rotate(0); }
  25% { transform: rotate(-10deg); }
  50% { transform: rotate(8deg); }
  75% { transform: rotate(-4deg); }
  100% { transform: rotate(0); }
}
@keyframes mkDigita { from { transform: translateY(0); } to { transform: translateY(-4%); } }
@keyframes mkPulo {
  0%, 100% { transform: translateY(0) scale(1); }
  40% { transform: translateY(-18%) scale(1.04, 0.97); }
}
</style>
