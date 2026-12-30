import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://milwingames.pk';

  // Main Pages & User Pages
  const mainPages = [
    {
      url: baseUrl,
      lastModified: '2026-12-31',
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/download`,
      lastModified: '2026-12-31',
      changeFrequency: 'weekly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: '2026-11-27',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/deposit`,
      lastModified: '2026-11-27',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/withdraw`,
      lastModified: '2026-07-29',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: '2026-12-31',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: '2026-12-31',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ];

  // Content & Blog Pages
  const contentPages = [
    {
      url: `${baseUrl}/blog`,
      lastModified: '2026-11-27',
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/mil-win-apk-download-old-version`,
      lastModified: '2026-11-26',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/how-to-withdraw-money-from-milwin-game-to-jazzcash-and-easypaisa`,
      lastModified: '2026-11-26',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/teen-patti-rules-how-to-play-and-win-milwin-game`,
      lastModified: '2026-11-26',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/is-milwin-game-real-or-fake`,
      lastModified: '2026-11-26',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: '2026-08-20',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ];

  // Legal & Policy Pages
  const legalPages = [
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: '2026-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: '2026-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: '2026-08-20',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ];

  // Game Category Pages
  const gamePages = [
    {
      url: `${baseUrl}/games/teen-patti`,
      lastModified: '2026-11-27',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/slots`,
      lastModified: '2026-11-27',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/games/roulette`,
      lastModified: '2026-11-27',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ];

  return [
    ...mainPages,
    ...contentPages,
    ...gamePages,
    ...legalPages,
  ];
}
