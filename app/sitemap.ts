import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { ONLINE_ORDERING_ENABLED } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]

  if (ONLINE_ORDERING_ENABLED) {
    pages.push({
      url: `${SITE_URL}/bestilling`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  }

  return pages
}
