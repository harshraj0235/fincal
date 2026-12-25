export const dynamic = "force-static";
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/astro-finance', '/festival/', '/festival-tools/', '/religious', '/games/', '/moneycal-gk/', '/tools/tool-placeholder/', '/calculators/programmatic-master-dispatcher/', '/calculators/programmatic-emi-dispatcher/', '/calculators/programmatic-sip-dispatcher/', '/calculators/programmatic-income-tax-dispatcher/'],
    },
    sitemap: ['https://moneycal.in/sitemap.xml', 'https://moneycal.in/sitemaps/calculators.xml', 'https://moneycal.in/sitemaps/guides.xml', 'https://moneycal.in/sitemaps/jobs.xml', 'https://moneycal.in/sitemaps/schemes.xml', 'https://moneycal.in/sitemaps/rates.xml', 'https://moneycal.in/sitemaps/learn.xml'],
  };
}
