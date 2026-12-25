export const dynamic = "force-static";
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/tools/tool-placeholder/', '/calculators/programmatic-master-dispatcher/', '/calculators/programmatic-emi-dispatcher/', '/calculators/programmatic-sip-dispatcher/', '/calculators/programmatic-income-tax-dispatcher/'],
    },
    sitemap: 'https://moneycal.in/sitemap.xml',
  };
}
