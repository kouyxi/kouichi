<script setup lang="ts">
import { phases, process, questions } from '~/data/process'

usePage({
  title: 'Processo · Kouichi Studio',
  description: 'Cinco etapas, da ideia ao site no ar. Você vê a prévia antes de pagar.',
})
</script>

<template>
  <SitePage :scripts="['talk', 'pigeon']">
    <main id="main">
      <PageIntro :title="process.title">{{ process.intro[0] }} <span>{{ process.intro[1] }}</span></PageIntro>
      <!-- Três trechos, medidos por quando se paga, e as cinco cenas lado a lado; no celular, uma lista -->
      <section class="process" aria-label="As cinco etapas">
        <div v-for="p in phases" :key="p.label" class="phase" :style="`--steps:${p.steps.length}`">
          <p class="span"><strong>{{ p.label }}</strong><span v-if="p.time">{{ p.time.replaceAll(' ', '\u00A0') }}</span></p>
          <article v-for="s in p.steps" :id="s.id" :key="s.id" class="step"><img :src="`/img/steps/${s.id}-760.avif`" width="760" height="570" :alt="s.alt" decoding="async"><div><h2>{{ s.name }}</h2><p>{{ s.short }}</p></div></article>
        </div>
        <p class="note">{{ process.note }}</p>
      </section>
      <section class="questions"><h2>Perguntas comuns</h2><dl><div v-for="q in questions" :key="q.ask"><dt>{{ q.ask }}</dt><dd>{{ q.answer }}</dd></div></dl></section>
      <section class="first night"><div class="split">
        <div class="ask"><h2>{{ process.closing }}</h2><p class="lead">Pode ser esta.</p><p class="note">Respondo em até 1&nbsp;dia&nbsp;útil.</p></div>
        <div class="talking"><div class="thread"><TalkExchange :talk="process.talk" first /></div>
          <TalkActions :talk="process.talk" track="wa_processo" /><span class="pigeon" data-pose="0" aria-hidden="true"><img src="/img/objects/pigeon.webp" width="1296" height="296" alt="" loading="lazy" decoding="async"></span></div>
      </div></section>
    </main>
  </SitePage>
</template>
