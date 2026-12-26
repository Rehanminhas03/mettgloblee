import { PageShell } from '@/components/page/PageShell';
import { PageHero, HeroAccent } from '@/components/page/PageHero';
import { Section } from '@/components/page/ui';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata, pageJsonLd } from '@/lib/seo';

export const metadata = pageMetadata('/trust');

/**
 * Plain statements only. Add training, insurance or certificates here only
 * when they exist and management has confirmed them.
 */
const ROWS = [
  {
    heading: 'Client data',
    copy: 'Confidentiality terms are part of our client agreements. Each team member has individual logins. Access is limited to what the work needs.',
  },
  {
    heading: 'Healthcare work',
    copy: 'We sign a Business Associate Agreement before accessing patient information. Support is administrative only. Assistants work remotely from Pakistan, and patient information stays in your systems.',
  },
  {
    heading: 'AI video',
    copy: 'A person reviews every video. Realistic AI video is labelled. No real brands or logos appear without permission.',
  },
  {
    heading: 'Reviews',
    copy: 'Every review and quote on this site comes from a real client. We never pay for reviews.',
  },
];

export default function TrustPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd('/trust')} />
      <JsonLd data={pageJsonLd('/trust', 'WebPage')} />

      <PageHero
        kicker="TRUST"
        title={
          <>
            How we protect
            <br />
            <HeroAccent>your business.</HeroAccent>
          </>
        }
      />

      <Section className="!pt-4">
        <dl className="m-0 max-w-[900px]">
          {ROWS.map(row => (
            <div
              key={row.heading}
              className="border-p-line max-b620:grid-cols-1 grid grid-cols-[.4fr_1fr] gap-6 border-t py-7 last:border-b"
            >
              <dt className="text-[20px] font-bold tracking-[-.02em]">
                {row.heading}
              </dt>
              <dd className="text-p-muted m-0 leading-[1.75]">{row.copy}</dd>
            </div>
          ))}
          <div className="border-p-line max-b620:grid-cols-1 grid grid-cols-[.4fr_1fr] gap-6 border-y py-7">
            <dt className="text-[20px] font-bold tracking-[-.02em]">Contact</dt>
            <dd className="text-p-muted m-0 leading-[1.75]">
              Security questions:{' '}
              <a
                href="mailto:contact@mettglobal.com"
                className="text-p-gold font-bold"
              >
                contact@mettglobal.com
              </a>
            </dd>
          </div>
        </dl>
      </Section>
    </PageShell>
  );
}
