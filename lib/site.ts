// Shared restaurant info used for SEO metadata, JSON-LD, sitemap and robots.

export const SITE_URL = 'https://dinkebab.no'

export const RESTAURANT = {
  name: 'Din Kebab og Pizza',
  phone: '+47 22 28 40 00',
  phoneE164: '+4722284000',
  street: 'Feltspatveien 25',
  postalCode: '1155',
  city: 'Oslo',
  area: 'Lambertseter',
  district: 'Nordstrand',
  // Kartverket address point for Feltspatveien 25, 1155 Oslo
  latitude: 59.871459,
  longitude: 10.820878,
  rating: 4.8,
  // Fill in the number of Google reviews behind the 4.8 rating.
  // Google's validator expects a count alongside ratingValue.
  reviewCount: null as number | null,
}

export function restaurantJsonLd() {
  const r = RESTAURANT
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}/#restaurant`,
    name: r.name,
    url: SITE_URL,
    telephone: r.phoneE164,
    description:
      'Kebab, pizza og burger på Lambertseter i Oslo. Takeaway for Lambertseter, Nordstrand og nærområdet.',
    servesCuisine: ['Kebab', 'Pizza', 'Burger'],
    priceRange: 'kr',
    menu: `${SITE_URL}/#meny`,
    acceptsReservations: false,
    address: {
      '@type': 'PostalAddress',
      streetAddress: r.street,
      postalCode: r.postalCode,
      addressLocality: r.city,
      addressRegion: 'Oslo',
      addressCountry: 'NO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: r.latitude,
      longitude: r.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${r.latitude},${r.longitude}`,
    areaServed: ['Lambertseter', 'Nordstrand', 'Karlsrud', 'Munkelia', 'Bergkrystallen', 'Oslo'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '11:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '12:00',
        closes: '23:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
      ...(r.reviewCount ? { ratingCount: r.reviewCount } : {}),
    },
  }
}
