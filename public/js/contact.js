// O formulário só monta a mensagem: quem envia é o WhatsApp ou o e-mail da pessoa. O rascunho fica na aba.
{
  const $ = q => document.querySelector(q), form = $('.contact'), name = $('#name'), message = $('#message'), whatsapp = $('#send-whatsapp'), mail = $('#send-email'), email = $('#email').textContent, link = whatsapp.href.split('?')[0]
  const kinds = [...form.elements.kind], starts = [message.defaultValue, ...kinds.map(k => k.value)]
  try { const d = JSON.parse(sessionStorage.letter || '{}'); name.value = d.name || ''; message.value = d.message ?? message.defaultValue; for (const k of kinds) k.checked = k.value === d.kind } catch {}
  name.value ||= (new URLSearchParams(location.search).get('nome') || '').trim().slice(0, 60) // link de prospecção
  const update = () => {
    const who = name.value.trim(), full = ['Oi, Kouichi!', who && `Aqui é ${who.replace(/\.$/, '')}.`, message.value.trim() || message.defaultValue].filter(Boolean).join(' ')
    for (const f of [name, message]) f.parentNode.dataset.value = f.value || f.placeholder // o campo cresce com o texto: .grow em css/inner.css
    whatsapp.href = `${link}?text=${encodeURIComponent(full)}`; mail.href = `mailto:${email}?subject=${encodeURIComponent(`Um projeto${who ? ` (${who})` : ''}`)}&body=${encodeURIComponent(full)}`
    try { sessionStorage.letter = JSON.stringify({ name: name.value, message: message.value, kind: form.elements.kind.value }) } catch {}
  }
  const write = () => { message.focus({ preventScroll: true }); message.setSelectionRange(message.value.length, message.value.length) }
  // a opção troca só a primeira frase; o que a pessoa escreveu fica
  form.addEventListener('change', e => { if (e.target.name !== 'kind') return; const old = starts.find(s => message.value.startsWith(s)) || ''; message.value = `${e.target.value} ${message.value.slice(old.length).trimStart()}`; update() })
  form.addEventListener('click', e => { if (e.target.name === 'kind' && e.pointerType === 'mouse') write() }) // no toque o teclado taparia a tela, e pelas setas o foco tem que ficar nas opções
  form.addEventListener('input', update); form.addEventListener('submit', e => e.preventDefault()); update()
  name.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); write() } }) // Enter no nome leva à mensagem

  const copy = $('.copy'), status = $('.channels [role=status]'); let timer
  copy.addEventListener('click', async () => {
    let said = 'Copiado'; clearTimeout(timer)
    try { await navigator.clipboard.writeText(email) } catch { getSelection().selectAllChildren($('#email')); said = 'Selecionado' }
    copy.textContent = said; status.textContent = `E-mail ${said.toLowerCase()}`; timer = setTimeout(() => { copy.textContent = 'Copiar'; status.textContent = '' }, 3000)
  })
}
