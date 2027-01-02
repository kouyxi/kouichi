import { works } from './works'

export const SITE = 'https://kouichi.com.br'
export const NAME = 'Kouichi Studio'
export const EMAIL = 'victorkouichi40@gmail.com'
export const WHATSAPP = 'https://wa.me/5562981277721'
export const INSTAGRAM = 'https://www.instagram.com/kouyxi/'

/** Uma mensagem de quem lê e a minha resposta, no fim de Trabalhos e de Processo */
export interface Talk { mine: string, reply: string }

export const nav = [
  { label: 'Trabalhos', href: '/trabalhos' },
  { label: 'Processo', href: '/processo' },
  { label: 'Sobre', href: '/sobre' },
]

/**
 * O que ainda não pode ir ao ar. Cada trabalho com "example": true entra sozinho.
 * Com algum item aqui, toda página sai com noindex e scripts/guard.mjs faz o build do Cloudflare falhar,
 * então o site que está no ar continua no ar. Tudo real: a lista fica vazia.
 */
export const pending = works.filter(w => w.example).map(w => `${w.name} é site de terceiro (exemplo) em app/data/works.json`)

/** Páginas que o Google pode guardar. Trabalho real entra sozinho, e Trabalhos só entra quando tiver algum */
export const indexed = ['/', ...(works.length ? ['/trabalhos'] : []), '/processo', '/sobre', '/contato', ...works.filter(w => !w.example).map(w => `/trabalhos/${w.slug}`)]

/** Dados para o Google. O preço mora só aqui, igual ao vault (Offer & Pricing.md), e não aparece na página */
export const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  'name': NAME,
  'url': SITE,
  'image': `${SITE}/img/share.jpg`,
  'description': 'Design engineer em Goiânia. Sites, apps e sistemas, desenhados e programados.',
  'telephone': '+5562981277721',
  'email': EMAIL,
  'areaServed': [{ '@type': 'City', 'name': 'Goiânia' }, { '@type': 'State', 'name': 'Goiás' }],
  'address': { '@type': 'PostalAddress', 'addressLocality': 'Goiânia', 'addressRegion': 'GO', 'addressCountry': 'BR' },
  'founder': { '@type': 'Person', 'name': 'Victor Kouichi Ramos Kodama', 'alternateName': 'Kouichi' },
  'knowsLanguage': 'pt-BR',
  'priceRange': 'R$ 300 a R$ 600',
  'hasOfferCatalog': {
    '@type': 'OfferCatalog',
    'name': 'Serviços',
    'itemListElement': [{
      '@type': 'Offer',
      'price': '300',
      'priceCurrency': 'BRL',
      'description': 'Preço de começo para os 4 primeiros clientes; depois R$ 600',
      'itemOffered': { '@type': 'Service', 'name': 'Site de até 5 páginas' },
    }],
  },
}
