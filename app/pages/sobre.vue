<script setup lang="ts">
usePage({
  title: 'Sobre · Kouichi Studio',
  description: 'Kouichi, design engineer em Goiânia: metade designer, metade desenvolvedor. O que eu desenho é o que vai ao ar.',
})
</script>

<template>
  <SitePage>
    <main id="main" class="about">
      <h1>Só dou por pronto quando alguém abre e usa.</h1>
      <div class="film">
        <video muted loop playsinline preload="auto" poster="/img/studio.avif" width="1296" height="864" aria-label="Kouichi risca o quadro, toma um café, senta e programa"><source src="/img/studio-av1.mp4" type="video/mp4; codecs=&quot;av01.0.05M.08&quot;"><source src="/img/studio.mp4" type="video/mp4"></video>
        <PauseButton label="Pausar o filme" />
      </div>
      <div class="about-text">
        <p>Sou <span lang="en">design engineer</span>: metade designer, metade desenvolvedor. A cor do botão e o banco de dados entram na mesma conversa, e o que eu desenho é o que vai ao ar.</p>
        <p>Antes de desenhar, pergunto para que serve e quem vai usar. Muita ideia boa chega grande demais. Separo o que precisa existir no primeiro dia e deixo o resto anotado.</p>
      </div>
      <div class="about-foot"><p>Moro em Goiânia e assino como Kouichi Studio.</p><a class="button quiet" href="/processo">Ver como eu trabalho<UiIcon name="right" /></a></div>
    </main>
  </SitePage>
</template>
