<script setup lang="ts">
import { email, nomeCompleto } from '~/data/contato'

// Aviso de privacidade (27/11/2026). Diz só o que o site faz de verdade:
// app/plugins/analytics.client.ts carrega Clarity e Google Analytics (IP
// anonimizado) apenas no domínio kouichi.com.br; não há formulário que
// guarde dados aqui; o WhatsApp abre no app da pessoa.
useHead({
  title: 'Privacidade | Kouichi',
  meta: [{ name: 'description', content: 'O que o site kouichi.com.br coleta, para quê e como pedir para apagar.' }]
})
</script>

<template>
  <main class="pv">
    <NuxtLink to="/" class="pv-volta">← Voltar ao site</NuxtLink>
    <h1>Privacidade</h1>
    <p class="pv-data">Atualizado em 27 de novembro de 2026</p>

    <h2>O que este site coleta</h2>
    <p>
      Para saber quais partes da página ajudam e quais atrapalham, uso duas
      ferramentas de medição: o <strong>Microsoft Clarity</strong>, que registra
      cliques, rolagem e gravações anônimas da navegação, e o
      <strong>Google Analytics</strong>, com o IP anonimizado, que conta visitas
      e cliques nos botões. Elas usam cookies. Não vendo nem repasso esses dados.
    </p>
    <p>
      O site não tem cadastro nem formulário que guarde o que você escreve. O
      nome que você digita na prévia e a mensagem do fim da página ficam
      escondidos nas gravações e só saem do seu navegador quando você mesmo
      envia pelo WhatsApp.
    </p>

    <h2>WhatsApp e e-mail</h2>
    <p>
      Os botões abrem o seu WhatsApp ou o seu e-mail com uma mensagem já
      escrita. O que você enviar chega só para mim e é usado para responder e
      fazer o seu orçamento.
    </p>

    <h2>Seus direitos</h2>
    <p>
      Pela LGPD, você pode pedir para ver, corrigir ou apagar os seus dados.
      Basta escrever para <a :href="`mailto:${email}`">{{ email }}</a>.
    </p>

    <p class="pv-quem">Responsável: {{ nomeCompleto }}, Goiânia, GO.</p>
  </main>
</template>

<style scoped>
.pv {
  max-width: 40rem;
  margin: 0 auto;
  padding: clamp(2.5rem, 8vw, 5rem) 1.25rem 5rem;
  font-family: 'Mona Sans Variable', system-ui, sans-serif;
  color: #07080F;
  line-height: 1.65;
}
.pv-volta { font-size: 0.9rem; color: #234D63; }
h1 {
  margin-top: 1.5rem;
  font-family: 'Mona Sans Variable', system-ui, sans-serif;
  font-weight: 400;
  font-size: clamp(2.4rem, 7vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.pv-data { margin-top: 0.4rem; font-size: 0.9rem; color: rgba(18, 18, 18, 0.65); }
h2 {
  margin-top: 2.25rem;
  font-family: 'Mona Sans Variable', system-ui, sans-serif;
  font-weight: 400;
  font-size: 1.4rem;
  letter-spacing: -0.01em;
}
p { margin-top: 0.75rem; }
a { text-decoration: underline; text-underline-offset: 0.2em; }
.pv-quem { margin-top: 2.5rem; font-size: 0.9rem; color: rgba(18, 18, 18, 0.65); }
</style>

<style>
/* o fundo do body vinha do main.css (creme do /lab); aqui é o papel da home */
body:has(.pv) { background: #F3F0EE; font-family: 'Mona Sans Variable', system-ui, sans-serif; }
</style>
