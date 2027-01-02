/** Tudo o que a página Processo diz. Prazo, rodada e pagamento seguem o vault (Contrato e Recebimento.md) */
export const process = {
  title: 'Da ideia ao ar',
  intro: ['Você vê a prévia antes de pagar,', 'e o site pronto antes da segunda metade.'],
  note: 'Prazo de um site de até 5 páginas, contado de quando a primeira metade está paga e o seu material chegou. Acima disso, de 10 a 15 dias úteis.',
  closing: 'A primeira etapa custa uma mensagem',
  talk: { mine: 'Tenho uma ideia, mas ela está pela metade.', reply: 'Pode vir pela metade. Eu pergunto o que faltar.' },
}

/** id: âncora em /processo e nome da imagem em public/img/steps */
export interface Step { id: string, name: string, alt: string, short: string }

/** As cinco etapas em três trechos, divididos por quando a pessoa paga */
export const phases: { label: string, time?: string, steps: Step[] }[] = [
  {
    label: 'Antes de pagar',
    steps: [
      { id: 'talk', name: 'Conversa', alt: 'Kouichi sentado com um caderno no joelho, diante de um banco vazio com uma xícara', short: 'Você conta a ideia do jeito que ela está. Eu devolvo por escrito o que entra e o que fica de fora.' },
      { id: 'preview', name: 'Prévia', alt: 'Kouichi comparando amostras de cor com uma página presa num cavalete', short: 'Um trecho da página já com letra, cor e foto. Se eu errei a direção, é aqui que você diz.' },
    ],
  },
  {
    label: 'Primeira metade paga',
    time: '5 a 15 dias úteis',
    steps: [
      { id: 'code', name: 'Código', alt: 'Kouichi programando numa mesa pequena, com a página aberta no celular ao lado', short: 'Faço a inicial primeiro, e as outras páginas herdam dela. Você acompanha num link de teste.' },
      { id: 'revisions', name: 'Ajustes', alt: 'Kouichi circulando em vermelho um bloco da página presa no cavalete', short: 'Duas rodadas: uma para a inicial, outra para o resto. Mande tudo de uma vez.' },
    ],
  },
  {
    label: 'Segunda metade paga',
    steps: [
      { id: 'live', name: 'No ar', alt: 'Kouichi com o celular na mão, ao lado de um notebook com a mesma página', short: 'O site entra no seu domínio e o código é seu. Por três meses, mando um relatório com os números.' },
    ],
  },
]

export const questions = [
  {
    ask: 'Quanto custa?',
    answer: 'Depende do tamanho, e eu digo o valor na primeira conversa. Você paga metade quando aprova a prévia e metade antes de o site ir ao ar, por Pix.',
  },
  {
    ask: 'O que eu preciso mandar?',
    answer: 'A logo, as fotos e o básico do negócio: serviços, preços, horário e endereço. O texto eu escrevo a partir disso. Não crio logo nem tiro foto, e o prazo só corre com esse material na mão.',
  },
  {
    ask: 'Como funcionam os ajustes?',
    answer: 'São duas rodadas, já no preço, para trocar texto, imagem ou cor e corrigir o que saiu errado. Você tem 3 dias úteis para mandar cada uma; sem resposta, ela conta como aprovada. Página nova é outro orçamento, por escrito, antes de eu mexer.',
  },
  {
    ask: 'E depois dos três meses?',
    answer: 'O site e o código continuam seus. Se quiser que eu siga mandando o relatório de cada mês e mexendo no site, existe uma mensalidade. O domínio é pago à parte desde o começo, e a renovação de cada ano é com você.',
  },
]
