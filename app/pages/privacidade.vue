<script setup lang="ts">
import { EMAIL, WHATSAPP } from '~/data/site'

usePage({
  title: 'Privacidade · Kouichi Studio',
  description: 'O que o site do Kouichi Studio mede e como desligar.',
})
</script>

<template>
  <SitePage :scripts="['privacy']">
    <main id="main">
      <PageIntro title="Privacidade" note="Atualizado em 28 de dezembro de 2026">Nada é medido sem a sua licença, <span>e dá para desligar aqui mesmo.</span></PageIntro>
      <div class="policy">
        <section><h2>A medição neste aparelho</h2><div><p id="consent-status" role="status">A medição está desligada.</p><button id="consent-toggle" class="button quiet" type="button" hidden>Pode medir</button></div></section>
        <section><h2>O que a medição coleta</h2><div><p><strong>Microsoft Clarity.</strong> Cliques, rolagem e gravações anônimas da navegação.</p><p><strong>Google Analytics.</strong> Visitas, cliques nos botões e no e-mail e até onde você rolou a página, com o IP anonimizado.</p><p>Os dois usam cookies, só funcionam em kouichi.com.br e só com a sua licença. Servem para eu saber quais partes da página ajudam e quais atrapalham. Não vendo esses dados. Quem faz a medição recebe: a Microsoft, no Clarity, e o Google, no Analytics.</p></div></section>
        <section><h2>Formulário de contato</h2><div><p>Não envia nada por aqui. Ele abre o WhatsApp ou o e-mail no seu aparelho, com o seu texto pronto. O rascunho fica guardado no seu navegador enquanto a aba está aberta.</p><p>O que você enviar chega só para mim e serve para responder.</p></div></section>
        <section><h2>Apagar seus dados</h2><div><p>Escreva para <a class="link" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a> ou pelo <a class="link" :href="WHATSAPP" target="_blank" rel="noopener" data-track="wa_privacidade">WhatsApp</a> e eu apago o que tiver.</p></div></section>
        <section><h2>Quem é o responsável</h2><div><p>Victor Kouichi Ramos Kodama (Kouichi Studio), CNPJ&nbsp;70.297.838/0001-74, Goiânia,&nbsp;GO.</p></div></section>
      </div>
    </main>
  </SitePage>
</template>
