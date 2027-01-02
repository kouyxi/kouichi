import { SITE, indexed, pending } from '~/data/site'

/** Título, descrição e dados de compartilhar de uma página */
export function usePage({ title, description }: { title: string, description?: string }) {
  const { path } = useRoute()
  const isIndexed = indexed.includes(path)
  const url = SITE + path
  useHead({ title, link: isIndexed ? [{ rel: 'canonical', href: url }] : [] })
  useSeoMeta({
    description,
    robots: pending.length || !isIndexed ? 'noindex' : undefined,
    ...(isIndexed && {
      ogUrl: url,
      ogType: 'website' as const,
      ogLocale: 'pt_BR',
      ogTitle: title,
      ogDescription: description,
      ogImage: `${SITE}/img/share.jpg`,
      twitterCard: 'summary_large_image' as const,
    }),
  })
}
