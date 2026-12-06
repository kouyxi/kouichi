// Fonte única das perguntas: a seção visível e o JSON-LD (FAQPage) leem daqui.
// O Google exige que o schema bata com o que está na tela, então não duplique:
// o schema usa faqTexto(), que junta resposta, passos e nota na ordem da tela.
//
// 27/11/2026: dois grupos; prazo do site novo é 5 a 15 dias úteis (decisão
// dele); o invadido virou passos curtos e a parte de loja virtual/hospedagem
// foi para uma pergunta própria.
export interface Faq {
  id: string
  grupo: 'novo' | 'invadido'
  q: string
  a: string
  passos?: string[]
  nota?: string
}

export const grupos = [
  { id: 'novo', t: 'Site novo' },
  { id: 'invadido', t: 'Site invadido' }
] as const

export const faqs: Faq[] = [
  {
    id: 'preco',
    grupo: 'novo',
    q: 'Quanto custa?',
    a: 'Site de até 5 páginas: R$ 600, preço de começo até o 5º cliente. Depois, a partir de R$ 900. Mais de 5 páginas: valor na primeira conversa. A prévia é grátis. Metade quando você aprova, metade antes de ir ao ar, no Pix.'
  },
  {
    id: 'prazo',
    grupo: 'novo',
    q: 'Quanto tempo demora?',
    a: 'De 5 a 15 dias úteis depois que você aprova a prévia. O que muda o prazo é o tamanho do site e quando chegam as suas fotos, se tiver.'
  },
  {
    id: 'material',
    grupo: 'novo',
    q: 'O que você precisa de mim?',
    a: 'Pra começar, só o nome do negócio e o que você faz. Logo e fotos suas, se tiver: foto de banco todo mundo reconhece. Na conversa eu pergunto pra quem você vende e o que te diferencia de quem está na mesma rua.'
  },
  {
    id: 'nao-gostei',
    grupo: 'novo',
    q: 'E se eu não gostar da prévia?',
    a: 'Não paga nada e encerramos ali. A primeira metade só é paga se você aprovar.'
  },
  {
    id: 'alteracao',
    grupo: 'novo',
    q: 'Depois de pronto, posso pedir alteração?',
    a: 'Pode. Duas rodadas já estão inclusas: uma na página inicial, outra no resto. Em cada uma você me manda tudo de uma vez, em até 3 dias úteis. Depois disso, eu passo o valor antes de mexer. Nenhuma cobrança que a gente não combinou.'
  },
  {
    id: 'dominio',
    grupo: 'novo',
    q: 'Preciso comprar domínio e hospedagem?',
    a: 'Não pra começar. O site vai ao ar num link gratuito. Quando quiser o seunegocio.com.br, a gente resolve à parte, com o custo na mesa antes.'
  },
  {
    // 27/11/2026: do contrato e do recebimento no vault (PF, Pix no CPF, sem NF ainda)
    id: 'contrato',
    grupo: 'novo',
    q: 'Tem contrato e recibo?',
    a: 'Tem. Antes de começar eu mando um contrato simples em PDF, e cada Pix tem recibo. O Pix sai no meu nome, Victor Kouichi Ramos Kodama. Nota fiscal eu ainda não emito: se o seu negócio precisa dela, me avisa na primeira conversa.'
  },
  {
    id: 'dono',
    grupo: 'novo',
    q: 'O site fica sendo meu?',
    a: 'Fica. O domínio, se você quiser um, é registrado no seu nome. Depois do pagamento final, o site e os arquivos são seus.'
  },
  {
    id: 'ja-tenho',
    grupo: 'novo',
    q: 'Já tenho site. Dá pra melhorar em vez de refazer?',
    a: 'Às vezes dá, e sai bem mais barato. Me manda o link. Já falei "não precisa refazer" pra quem veio querendo pagar.'
  },
  {
    id: 'invadido',
    grupo: 'invadido',
    q: 'Meu site apareceu no Google com páginas que eu não criei. Você resolve?',
    a: 'Resolvo, em site WordPress (não sabe se o seu é? Me manda o link que eu vejo). R$ 300 por site, preço de começo até a 5ª limpeza. Depois, R$ 450.',
    passos: [
      'Diagnóstico grátis, sem precisar de acesso ao site.',
      'Você autoriza por escrito.',
      'Backup, limpeza, troca de senhas e atualização do que estava aberto.',
      'Peço ao Google para revisar o site.',
      'Você confere as páginas de aposta dando "página não encontrada" e o teste ao vivo do Google mostrando o site limpo. Aí paga, no Pix.'
    ],
    nota: 'Garantia: se voltar em até 90 dias, limpo de novo sem custo. Não vale se a nova invasão vier de plugin instalado depois, senha repassada ou falha da hospedagem.'
  },
  {
    id: 'invadido-outros',
    grupo: 'invadido',
    q: 'E se for loja virtual ou mais de um site?',
    a: 'Loja virtual, mais de um site ou invasão que vem da hospedagem: aviso o valor antes de seguir. Muita hospedagem também oferece limpeza, vale comparar.'
  }
]

/** Resposta inteira em texto corrido, na ordem em que aparece na tela. */
export function faqTexto(f: Faq): string {
  return [f.a, ...(f.passos ?? []).map((p, i) => `${i + 1}. ${p}`), f.nota].filter(Boolean).join(' ')
}
