import Link from 'next/link';
import { PageShell } from '@/components/page/PageShell';
import { PageHero, HeroAccent } from '@/components/page/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata, pageJsonLd } from '@/lib/seo';
import { SERVICES } from '@/lib/services';
import { CASE_NAMES } from '@/lib/caseNames';

export const metadata = pageMetadata('/sitemap');

const GROUPS = [
  {
    label: 'OUR WORK',
    title: 'Projects and case studies',
    links: Object.entries(CASE_NAMES).map(([slug, item]) => ({
      href: `/portfolio/${slug}`,
      label: item.name,
    })),
  },
  {
    label: 'COMPANY',
    title: 'Core pages',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/healthcare', label: 'Healthcare' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
      { href: '/appointment', label: 'Book a meeting' },
      { href: '/trust', label: 'Trust' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Website Terms' },
    ],
  },
  {
    label: 'SERVICES',
    title: 'Capabilities',
    links: [
      { href: '/services', label: 'All services' },
      ...SERVICES.map(service => ({
        href: service.href,
        label: service.title,
      })),
    ],
  },
  {
    label: 'CURRENT BRIEFS',
    title: '2026 updates',
    links: [
      { href: '/update-amazon-fba-fees-2026', label: 'Amazon FBA fee changes' },
      {
        href: '/update-eu-ai-act-transparency-2026',
        label: 'EU AI Act transparency rules',
      },
      {
        href: '/update-google-ads-consent-2026',
        label: 'Google Ads consent requirements',
      },
      { href: '/update-eu-ics2-2026', label: 'EU ICS2 customs requirements' },
      {
        href: '/update-google-search-2026',
        label: 'Google Search technical fundamentals',
      },
    ],
  },
  {
    label: 'OPERATOR PLAYBOOKS',
    title: 'Planning and measurement',
    links: [
      { href: '/insight-utm-governance', label: 'Campaign naming and UTMs' },
      { href: '/insight-product-feed-health', label: 'Product feed health' },
      { href: '/insight-landed-cost-model', label: 'Landed-cost planning' },
      { href: '/insight-3pl-scorecard', label: 'The 3PL scorecard' },
    ],
  },
  {
    label: 'FIELD GUIDES',
    title: 'Practical knowledge',
    links: [
      {
        href: '/insight-ecommerce-operations',
        label: 'eCommerce operations after the click',
      },
      { href: '/insight-conversion-audit', label: 'Website conversion audit' },
      { href: '/insight-ai-automation', label: 'Practical AI automation' },
      { href: '/insight-growth-system', label: 'Ads, offers & landing pages' },
      {
        href: '/insight-supply-chain-control',
        label: 'Inventory accuracy systems',
      },
      { href: '/insight-lead-generation-system', label: 'Prospecting systems' },
      { href: '/insight-ai-video-brief', label: 'AI video briefing' },
      {
        href: '/insight-erp-for-growing-businesses',
        label: 'When a business needs its own ERP',
      },
      {
        href: '/insight-booking-app-partner-portal',
        label: 'Booking apps & partner portals',
      },
      {
        href: '/insight-digital-outdoor-marketing',
        label: 'Digital and outdoor marketing together',
      },
      {
        href: '/insight-dealership-lead-engine',
        label: 'Automotive dealership lead engines',
      },
      {
        href: '/insight-healthcare-clinic-local-seo',
        label: 'Healthcare & clinic local SEO',
      },
    ],
  },
];

export default function SitemapPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd('/sitemap')} />
      <JsonLd data={pageJsonLd('/sitemap', 'WebPage')} />

      <PageHero
        kicker="SITE MAP"
        title={
          <>
            Everything Mett Global.
            <br />
            <HeroAccent>One index.</HeroAccent>
          </>
        }
      >
        A human-readable directory of the public website. Search engines can
        also use the XML sitemap referenced in robots.txt.
      </PageHero>

      {/* .section.sitemap-section */}
      <section className="max-b620:px-6 px-[8vw] pt-5 pb-[90px]">
        <div className="max-b760:grid-cols-1 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-4">
          {GROUPS.map(group => (
            <article
              key={group.label}
              className="border-p-line grid content-start rounded-3xl border bg-white p-[30px]"
            >
              <small className="text-p-gold font-black tracking-[.14em]">
                {group.label}
              </small>
              <h2 className="mt-[10px] mb-[22px] text-[30px] tracking-[-.04em]">
                {group.title}
              </h2>
              {group.links.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-t border-[#ebe3d5] py-[10px] text-[13px] font-bold hover:text-[#8c6118]"
                >
                  {link.label}
                </Link>
              ))}
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
