// Medição e link de prospecção. A medição só carrega depois do "Pode medir" e só em kouichi.com.br (prévia do Cloudflare, localhost e testes não contam como visita).
{
  const ANALYTICS = 'G-FSXL9WXYXS', CLARITY = 'xoelmjczir'
  const KEY = 'medir' // guarda "sim" ou "nao"; os mesmos nomes do site antigo, ver privacy.js
  const live = /(^|\.)kouichi\.com\.br$/.test(location.hostname)

  // ?nome=Padaria+Do+Ze: o nome entra na mensagem dos botões de WhatsApp, e sai do endereço para não ir parar na medição. talk.js e contact.js rodam antes e leem por conta própria
  const name = (new URLSearchParams(location.search).get('nome') || '').trim().slice(0, 60)
  if (name) {
    for (const link of document.querySelectorAll('a[href*="wa.me"]:not(#send-whatsapp)')) {
      const url = new URL(link.href), text = url.searchParams.get('text')?.replace(/^Oi, Kouichi!( Aqui é [^.]*\.)? /, '') || 'Quero te contar do meu negócio.'
      url.searchParams.set('text', `Oi, Kouichi! Aqui é ${name}. ${text}`)
      link.href = url.href
    }
    const clean = new URL(location.href)
    clean.searchParams.delete('nome')
    history.replaceState(history.state, '', clean)
  }

  const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
  const start = () => {
    if (!live || window.gtag) return
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', ANALYTICS, { anonymize_ip: true })
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) }
    const inject = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s) }
    const load = () => { inject(`https://www.clarity.ms/tag/${CLARITY}`); inject(`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS}`) }
    const later = () => { 'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500) }
    if (document.readyState === 'complete') later()
    else addEventListener('load', later, { once: true })
  }

  const ask = () => {
    const box = document.createElement('section')
    box.className = 'consent'; box.setAttribute('aria-label', 'Licença para medir as visitas')
    box.innerHTML = `<p>Posso medir como você usa o site? Uso Google Analytics e Clarity, com cookies. <a class="link" href="/privacidade">Ver o que é medido</a></p><div><button class="button quiet" type="button" data-answer="nao">Não medir</button><button class="button quiet" type="button" data-answer="sim">Pode medir</button></div>`
    box.addEventListener('click', (e) => {
      const answer = e.target.closest('[data-answer]')?.dataset.answer
      if (!answer) return
      try { localStorage.setItem(KEY, answer) } catch {}
      box.remove()
      if (answer === 'sim') start()
    })
    document.body.appendChild(box)
  }
  if (read() === 'sim') start()
  else if (read() !== 'nao') {
    // só depois de rolar, para não cobrir o botão do topo; e quem volta ao topo não a encontra em cima da frase nem dos botões da abertura.
    // no fim da página ela também sai, para não cobrir o rodapé. Ela nunca empurra a página
    const footer = document.querySelector('.site-footer')
    const onScroll = () => {
      const box = document.querySelector('.consent'), past = scrollY > innerHeight * 0.6 && !(footer?.getBoundingClientRect().top < innerHeight - 24)
      if (box) box.hidden = !past
      else if (read()) removeEventListener('scroll', onScroll)
      else if (past) ask()
    }
    addEventListener('scroll', onScroll, { passive: true })
  }

  const track = (event, data = {}) => {
    if (!live) return
    try {
      window.gtag?.('event', event, data)
      if (window.clarity) { window.clarity('event', event); for (const key in data) window.clarity('set', key, String(data[key])) }
    } catch {}
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href]')
    if (!link) return
    const place = link.dataset.track, href = link.getAttribute('href')
    if (href.includes('wa.me')) track('whatsapp_click', { location: place || 'wa_desconhecido' })
    else if (href.startsWith('mailto:')) track('email_click', { location: place || 'email' })
    else if (place) track('link_click', { location: place })
  })
  const seen = new Set()
  let queued = false
  addEventListener('scroll', () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      const height = document.documentElement.scrollHeight - innerHeight
      if (height <= 0) return
      for (const percent of [25, 50, 75, 100]) if (scrollY / height * 100 >= percent && !seen.has(percent)) {
        seen.add(percent)
        track('scroll_depth', { percent, page: location.pathname })
      }
    })
  }, { passive: true })
}
