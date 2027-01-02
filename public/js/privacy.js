// Liga e desliga a medição neste aparelho. A chave "medir" e os valores "sim" e "nao" são os do site que está no ar.
{
  const toggle = document.querySelector('#consent-toggle'), status = document.querySelector('#consent-status'); let answer = null
  try { answer = localStorage.getItem('medir') } catch {}
  const show = text => { const on = answer === 'sim'; status.textContent = text || (on ? 'A medição está ligada.' : 'A medição está desligada.'); toggle.textContent = on ? 'Parar de medir' : 'Pode medir'; toggle.hidden = false }
  show()
  toggle.addEventListener('click', () => {
    answer = answer === 'sim' ? 'nao' : 'sim'
    try { localStorage.setItem('medir', answer) } catch { answer = 'nao'; return show('Este navegador não deixa guardar a sua escolha. A medição continua desligada.') }
    if (answer === 'nao') for (const c of document.cookie.split(';')) { const n = c.split('=')[0].trim(); if (/^(_ga|_cl)/.test(n)) for (const d of ['', '; domain=.kouichi.com.br']) document.cookie = `${n}=; Max-Age=0; path=/${d}` }
    show(answer === 'sim' ? 'Pronto. A medição começa na próxima página que você abrir.' : 'Pronto. A medição está desligada.')
  })
}
