import type { Talk } from './site'
import list from './works.json'

interface Shot { alt: string, text: string }

/** Um trabalho da vitrine. A ordem do works.json é a ordem das páginas. Lista vazia: a inicial não mostra a seção e Trabalhos diz que não há nenhum */
export interface Work {
  slug: string
  name: string
  /** em minúscula: "site de padaria" */
  type: string
  domain: string
  url: string
  /** true: site de terceiro, só na prévia. Segura a publicação (ver pending, em site.ts) */
  example: boolean
  /** aparece na página inicial */
  featured: boolean
  /** a minha opinião, embaixo do cartão */
  why: string
  summary: string
  title: string
  text: string[]
  shots: Record<'wide-1' | 'wide-2' | 'phone-1' | 'phone-2', Shot>
  talk: Talk
}

export const works = list as unknown as Work[]
export const featured = works.filter(w => w.featured)
export const allExamples = works.length > 0 && works.every(w => w.example)

/** a conversa do fim de Trabalhos enquanto não há nenhum */
export const emptyTalk: Talk = { mine: 'Meu site é antigo e eu evito mandar o link.', reply: 'Manda para mim. Eu digo o que fica e o que sai.' }
