import type { MetadataRoute } from 'next';
import { caseStudies, caseStudyPath } from '@/content/operations-case-studies';
import { SITE_URL } from '@/lib/site';

/**
 * XML sitemap, carrying over the exact routes, `lastmod` dates and priorities
 * from the hand-maintained `public/sitemap.xml` of the static build.
 */
const ENTRIES = [
  {
    path: '/portfolio/mytrackee-pakistan',
    lastModified: '2026-10-19',
    priority: 0.6,
  },
  { path: '/', lastModified: '2026-10-18', priority: 1.0 },
  { path: '/services', lastModified: '2026-10-06', priority: 0.9 },
  { path: '/portfolio', lastModified: '2026-10-18', priority: 0.9 },
  {
    path: '/portfolio/jetour-ittehad',
    lastModified: '2026-09-20',
    priority: 0.8,
  },
  {
    path: '/portfolio/hyundai-islamabad',
    lastModified: '2026-09-20',
    priority: 0.8,
  },
  {
    path: '/portfolio/csm-ittehad',
    lastModified: '2026-09-20',
    priority: 0.8,
  },
  { path: '/about', lastModified: '2026-10-14', priority: 0.8 },
  { path: '/blog', lastModified: '2026-10-06', priority: 0.9 },
  { path: '/contact', lastModified: '2026-10-06', priority: 0.8 },
  { path: '/appointment', lastModified: '2026-10-06', priority: 0.8 },
  { path: '/sitemap', lastModified: '2026-09-17', priority: 0.4 },
  { path: '/privacy', lastModified: '2026-10-14', priority: 0.3 },
  { path: '/terms', lastModified: '2026-10-06', priority: 0.3 },
  {
    path: '/portfolio/dealership-erp',
    lastModified: '2026-10-06',
    priority: 0.8,
  },
  {
    path: '/portfolio/ittehad-steel',
    lastModified: '2026-10-06',
    priority: 0.6,
  },
  { path: '/portfolio/sfykea', lastModified: '2026-10-05', priority: 0.8 },
  { path: '/portfolio/glumbum', lastModified: '2026-12-27', priority: 0.7 },
  {
    path: '/portfolio/serenada-mental-health',
    lastModified: '2026-10-05',
    priority: 0.6,
  },
  {
    path: '/portfolio/prospect-smile',
    lastModified: '2026-10-05',
    priority: 0.6,
  },
  {
    path: '/portfolio/luxury-ohare-limo',
    lastModified: '2026-10-05',
    priority: 0.6,
  },
  {
    path: '/digital-marketing-growth',
    lastModified: '2026-10-05',
    priority: 0.9,
  },
  {
    path: '/web-software-development',
    lastModified: '2026-10-05',
    priority: 0.9,
  },
  { path: '/ai-automation-content', lastModified: '2026-10-05', priority: 0.9 },
  {
    path: '/ai-video-studio',
    lastModified: '2026-12-26',
    priority: 0.9,
  },
  {
    path: '/healthcare-virtual-assistants',
    lastModified: '2026-12-26',
    priority: 0.9,
  },
  { path: '/healthcare', lastModified: '2026-12-26', priority: 0.8 },
  { path: '/trust', lastModified: '2026-12-26', priority: 0.6 },
  {
    path: '/ecommerce-supply-chain',
    lastModified: '2026-10-18',
    priority: 0.9,
  },
  {
    path: '/update-amazon-fba-fees-2026',
    lastModified: '2026-09-17',
    priority: 0.8,
  },
  {
    path: '/update-eu-ai-act-transparency-2026',
    lastModified: '2026-09-17',
    priority: 0.8,
  },
  {
    path: '/update-google-ads-consent-2026',
    lastModified: '2026-09-17',
    priority: 0.8,
  },
  { path: '/update-eu-ics2-2026', lastModified: '2026-09-17', priority: 0.8 },
  {
    path: '/update-google-search-2026',
    lastModified: '2026-09-17',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-fba-inbound-claims',
    lastModified: '2026-10-24',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-fba-fee-audit',
    lastModified: '2026-10-24',
    priority: 0.8,
  },
  {
    path: '/insight-manual-amazon-reimbursement-vs-bots',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-fba-lost-damaged-inventory',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-inbound-placement-fees',
    lastModified: '2026-10-25',
    priority: 0.8,
  },
  {
    path: '/insight-custom-portals-vs-saas',
    lastModified: '2026-10-25',
    priority: 0.8,
  },
  {
    path: '/insight-b2b-lead-generation-apollo-stack',
    lastModified: '2026-10-25',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-awd-vs-3pl',
    lastModified: '2026-10-25',
    priority: 0.8,
  },
  {
    path: '/insight-nextjs-vs-no-code-portals',
    lastModified: '2026-10-25',
    priority: 0.8,
  },
  {
    path: '/insight-dealership-lead-engine',
    lastModified: '2026-10-28',
    priority: 0.8,
  },
  {
    path: '/insight-healthcare-clinic-local-seo',
    lastModified: '2026-10-28',
    priority: 0.8,
  },
  {
    path: '/insight-meta-ads-agency-ecommerce',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-amazon-fba-reimbursement-service',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-outsourced-ecommerce-operations',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-dealership-erp-software',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-ai-automation-agency-small-business',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-digital-marketing-agency-islamabad',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-software-development-company-pakistan',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-walmart-wfs-reimbursement-claim',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-walmart-wfs-returns-reimbursement',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-meta-lead-ads-lead-quality',
    lastModified: '2026-10-30',
    priority: 0.8,
  },
  {
    path: '/insight-ecommerce-operations',
    lastModified: '2026-09-17',
    priority: 0.7,
  },
  {
    path: '/insight-conversion-audit',
    lastModified: '2026-09-17',
    priority: 0.7,
  },
  {
    path: '/insight-erp-for-growing-businesses',
    lastModified: '2026-10-06',
    priority: 0.7,
  },
  {
    path: '/insight-booking-app-partner-portal',
    lastModified: '2026-10-06',
    priority: 0.7,
  },
  {
    path: '/insight-digital-outdoor-marketing',
    lastModified: '2026-10-06',
    priority: 0.7,
  },
  { path: '/insight-ai-automation', lastModified: '2026-09-17', priority: 0.7 },
  { path: '/insight-growth-system', lastModified: '2026-09-17', priority: 0.7 },
  {
    path: '/insight-supply-chain-control',
    lastModified: '2026-09-17',
    priority: 0.7,
  },
  {
    path: '/insight-lead-generation-system',
    lastModified: '2026-09-17',
    priority: 0.7,
  },
  {
    path: '/insight-ai-video-brief',
    lastModified: '2026-09-17',
    priority: 0.7,
  },
  {
    path: '/insight-utm-governance',
    lastModified: '2026-09-20',
    priority: 0.7,
  },
  {
    path: '/insight-product-feed-health',
    lastModified: '2026-09-20',
    priority: 0.7,
  },
  {
    path: '/insight-landed-cost-model',
    lastModified: '2026-09-20',
    priority: 0.7,
  },
  { path: '/insight-3pl-scorecard', lastModified: '2026-09-20', priority: 0.7 },
];

/* The six operations studies come from their content records, so the sitemap
   cannot drift from the pages. Dates are real: the day the pages were added. */
const OPERATIONS_ENTRIES = caseStudies.map(study => ({
  path: caseStudyPath(study.slug),
  lastModified: '2026-10-18',
  priority: 0.8,
}));

const UPDATED_PATHS = new Set([
  '/',
  '/services',
  '/portfolio',
  '/digital-marketing-growth',
  '/ai-video-studio',
  '/healthcare',
  '/trust',
  '/healthcare-virtual-assistants',
  '/web-software-development',
  '/ai-automation-content',
  '/ecommerce-supply-chain',
  ...ENTRIES.filter(entry => entry.path.startsWith('/portfolio/')).map(
    entry => entry.path,
  ),
  ...OPERATIONS_ENTRIES.map(entry => entry.path),
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const reviewedToday = new Set([
    '/appointment',
    '/sitemap',
    '/blog',
    '/portfolio/dealership-erp',
    '/portfolio/jetour-ittehad',
    '/portfolio/hyundai-islamabad',
    '/portfolio/csm-ittehad',
    '/update-eu-ai-act-transparency-2026',
    '/update-eu-ics2-2026',
    '/update-amazon-fba-fees-2026',
    '/update-google-ads-consent-2026',
    '/update-google-search-2026',
    '/ecommerce-supply-chain',
    '/digital-marketing-growth',
    '/ai-automation-content',
    ...ENTRIES.filter(entry => entry.path.startsWith('/insight-')).map(
      entry => entry.path,
    ),
  ]);
  return [...ENTRIES, ...OPERATIONS_ENTRIES].map(entry => ({
    url: entry.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${entry.path}`,
    lastModified: reviewedToday.has(entry.path)
      ? '2026-10-30'
      : UPDATED_PATHS.has(entry.path)
        ? '2026-10-30'
        : entry.lastModified || '2026-10-30',
    priority: entry.priority,
  }));
}
