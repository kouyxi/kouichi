// O fim de Trabalhos e de Processo: quando a seção chega na tela, a conversa aparece, a mensagem entra e a resposta vem. Acontece uma vez só e fica. Em Trabalhos, escolher outro print troca a conversa, e o botão manda a que está na tela
{
  const root = document.querySelector('.night'), thread = root.querySelector('.thread'), talks = [...root.querySelectorAll('.exchange')], send = root.querySelector('.send'), picks = [...root.querySelectorAll('.picks button')], calm = matchMedia('(prefers-reduced-motion: reduce)')
  const visitor = (new URLSearchParams(location.search).get('nome') || '').trim().slice(0, 60), hello = `Oi, Kouichi!${visitor && ` Aqui é ${visitor}.`}` // link de prospecção, ver consent.js
  const SEND = 180, THINK = 300, ANSWER = 700, base = send.href.split('?')[0]
  let timers = []
  const stage = (talk, name) => { talk.className = `exchange on ${name}`; if (name) root.dispatchEvent(new CustomEvent('talk', { detail: name })) } // quem ouve é js/puppet.js
  const play = (n, start = 0) => {
    const talk = talks[n]; timers.forEach(clearTimeout); talks.forEach(t => { t.className = 'exchange' }); stage(talk, ''); thread.classList.add('here')
    picks.forEach((p, i) => p.setAttribute('aria-pressed', i === n)); send.href = `${base}?text=${encodeURIComponent(`${hello} ${talk.querySelector('.mine p').textContent}`)}`
    if (calm.matches) return stage(talk, 'sent answered')
    void talk.offsetWidth // a mensagem entra a partir do lugar de fora, também na troca
    timers = [[start, 'sent'], [start + THINK, 'sent thinking'], [start + THINK + ANSWER, 'sent answered']].map(([ms, name]) => setTimeout(stage, ms, talk, name))
  }
  document.documentElement.classList.add('js'); stage(talks[0], '')
  const arrival = new IntersectionObserver(async ([e]) => { if (!e.isIntersecting) return; arrival.disconnect(); const image = talks[0].querySelector('.print'); if (image) await Promise.race([image.decode().catch(() => {}), new Promise(r => setTimeout(r, 1000))]); if (!thread.classList.contains('here')) play(0, SEND) }, { threshold: .5 })
  arrival.observe(thread)
  picks.forEach((p, n) => p.addEventListener('click', () => { arrival.disconnect(); play(n) }))
}
