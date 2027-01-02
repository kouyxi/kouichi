<script setup lang="ts">
import { EMAIL, INSTAGRAM, WHATSAPP } from '~/data/site'

usePage({
  title: 'Contato · Kouichi Studio',
  description: 'Fale com o Kouichi Studio por WhatsApp ou e-mail. O formulário monta a mensagem para você, e a resposta chega em até 1 dia útil.',
})
/** value é a primeira frase da mensagem; cada opção tem o seu objeto em public/img/objects */
const kinds = [
  { label: 'Site novo', value: 'Quero um site novo.', object: 'laptop' },
  { label: 'Refazer site', value: 'Quero refazer meu site.', object: 'monitor' },
  { label: 'App', value: 'Quero um app.', object: 'mobile' },
  { label: 'Sistema', value: 'Preciso de um sistema.', object: 'screen' },
  { label: 'Só uma ideia', value: 'Por enquanto é só uma ideia.', object: 'sketch' },
]
const start = 'Quero te contar do meu projeto.'
const [user, domain] = EMAIL.split('@')
</script>

<template>
  <SitePage :scripts="['contact']">
    <main id="main">
      <PageIntro title="Conta a ideia do jeito que ela está.">Pode vir pela metade. <span>Respondo em até 1&nbsp;dia&nbsp;útil.</span></PageIntro>
      <!-- Uma caixa só, já começada: a opção escreve a primeira frase, o nome entra no meio dela e a pessoa continua -->
      <form class="contact" aria-label="Escrever a mensagem"><div class="panel">
        <fieldset><legend>O que é o projeto</legend><div class="choices"><label v-for="k in kinds" :key="k.value" class="choice"><input type="radio" name="kind" :value="k.value"><img :src="`/img/objects/${k.object}.webp`" alt=""><span>{{ k.label }}</span></label></div></fieldset>
        <a class="skip-form" href="#direct">Chamar direto<UiIcon name="down" /></a>
        <div class="letter">
          <label class="hello">Oi, Kouichi! Aqui é <span class="grow"><input id="name" name="name" type="text" maxlength="60" size="1" autocomplete="organization" enterkeyhint="next" placeholder="seu nome ou o do negócio" aria-label="Seu nome ou o do negócio" data-clarity-mask="True"></span></label>
          <div class="grow"><textarea id="message" name="message" rows="1" maxlength="600" aria-label="Mensagem" aria-describedby="message-note" data-clarity-mask="True" :value="start" /></div>
          <div class="actions"><a id="send-whatsapp" class="button" :href="`${WHATSAPP}?text=${encodeURIComponent(`Oi, Kouichi! ${start}`)}`" target="_blank" rel="noopener" data-track="wa_form">Abrir no WhatsApp<UiIcon name="out" /></a><a id="send-email" class="button quiet" :href="`mailto:${EMAIL}`" data-track="email_form">Abrir no e-mail</a><p id="message-note" class="note">A mensagem abre pronta, <span class="keep">e quem envia é você.</span></p></div>
        </div>
      </div></form>
      <section id="direct" class="direct">
        <img class="figure" src="/img/steps/talk.avif" width="1200" height="900" alt="Kouichi sentado com um café e um bloco de notas, de frente para um banco vazio com outro café" loading="lazy" decoding="async">
        <div><h2>O outro banco está vago.</h2><p class="lead"><span>Pula o formulário e me chama direto.</span></p>
          <ul class="channels">
            <li><span class="note">WhatsApp</span><a :href="WHATSAPP" target="_blank" rel="noopener" data-track="wa_contato"><span>(62) 98127-7721</span><UiIcon name="out" /></a></li>
            <li><span class="note">E-mail</span><a :href="`mailto:${EMAIL}`"><span id="email">{{ user }}<wbr>@{{ domain }}</span></a><button class="copy" type="button">Copiar</button><span class="sr-only" role="status" /></li>
            <li><span class="note">Instagram</span><a :href="INSTAGRAM" target="_blank" rel="noopener"><span>@kouyxi</span><UiIcon name="out" /></a></li>
          </ul></div>
      </section>
    </main>
  </SitePage>
</template>
