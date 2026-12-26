import Link from 'next/link';
import { PageShell } from '@/components/page/PageShell';
import { PageHero, HeroAccent } from '@/components/page/PageHero';
import { ContactBand } from '@/components/page/ContactBand';
import { Section, SectionHead } from '@/components/page/ui';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata, pageJsonLd } from '@/lib/seo';
import { LEADERSHIP } from '@/lib/leadership';

export const metadata = pageMetadata('/healthcare');

const WAYS = [
  {
    label: 'GROW',
    title: 'Websites, local SEO and ads that bring patients to your practice.',
    href: '/digital-marketing-growth',
    cta: 'Marketing & Growth',
  },
  {
    label: 'RUN',
    title:
      'Dedicated assistants for calls, scheduling, intake and billing follow-up.',
    href: '/healthcare-virtual-assistants',
    cta: 'Healthcare Virtual Assistants',
  },
];

const PROOF = [
  {
    name: 'Serenada Mental Health',
    meta: 'Georgetown and Waco, Texas',
    work: 'Website, SEO and two dedicated virtual assistants.',
    href: '/portfolio/serenada-mental-health',
  },
  {
    name: 'Prospect Smile',
    meta: 'Mount Prospect, Illinois',
    work: 'Website and local SEO.',
    href: '/portfolio/prospect-smile',
  },
];

const QUESTIONS = [
  {
    question: 'Do you only work with healthcare?',
    answer:
      'No. Healthcare is our lead market in the USA. We also serve other local businesses.',
  },
  {
    question: 'Can we start with one service?',
    answer:
      'Yes. Start with marketing or with one assistant, and add the other later.',
  },
];

const CARD = 'border-p-line rounded-3xl border bg-white p-8';

export default function HealthcarePage() {
  const usman = LEADERSHIP.find(person => person.email.startsWith('usman'));

  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd('/healthcare')} />
      <JsonLd data={pageJsonLd('/healthcare', 'WebPage')} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: QUESTIONS.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }}
      />

      <PageHero
        kicker="HEALTHCARE · USA"
        title={
          <>
            More patients in.
            <br />
            <HeroAccent>Less admin on your team.</HeroAccent>
          </>
        }
        actions={
          <a
            href="/appointment?topic=healthcare-va"
            className="border-p-ink bg-p-ink inline-flex items-center justify-center rounded-full border px-5 py-[15px] text-xs font-extrabold text-white"
          >
            Book a healthcare strategy session
          </a>
        }
      >
        Marketing and virtual assistants for US healthcare practices, from one
        team.
      </PageHero>

      <Section className="!pt-4">
        <SectionHead heading="Two ways we help.">
          Start with either one. Both work from the same team.
        </SectionHead>
        <div className="max-b900:grid-cols-1 grid grid-cols-2 gap-5">
          {WAYS.map(way => (
            <Link
              key={way.href}
              href={way.href}
              className={`${CARD} hover:border-p-gold flex flex-col transition-colors`}
            >
              <small className="text-p-gold text-[10px] font-black tracking-[.16em]">
                {way.label}
              </small>
              <h3 className="mt-4 mb-6 text-[24px] leading-[1.25] tracking-[-.03em]">
                {way.title}
              </h3>
              <span className="text-p-gold mt-auto text-xs font-black">
                {way.cta} →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="Our work.">
          Published case studies for healthcare practices.
        </SectionHead>
        <div className="max-b900:grid-cols-1 grid grid-cols-2 gap-5">
          {PROOF.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`${CARD} hover:border-p-gold transition-colors`}
            >
              <h3 className="m-0 text-[24px] leading-[1.2] tracking-[-.03em]">
                {item.name}
              </h3>
              <p className="text-p-muted mt-2 mb-0">
                {item.meta}. {item.work}
              </p>
              <span className="text-p-gold mt-5 block text-xs font-black">
                View the case study →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 mb-0">
          <Link
            href="/insight-healthcare-clinic-local-seo"
            className="text-p-gold text-sm font-black"
          >
            Read the guide: local SEO for healthcare clinics →
          </Link>
        </p>
      </Section>

      {usman ? (
        <Section>
          <div className={`${CARD} max-w-[560px]`}>
            <small className="text-p-gold text-[10px] font-black tracking-[.16em]">
              U.S. BUSINESS DEVELOPMENT
            </small>
            <h2 className="my-3 text-[26px]">{usman.name}</h2>
            {usman.phone ? (
              <a
                href={usman.phone.href}
                className="text-p-gold block py-1 font-bold"
              >
                Call{' '}
                <span className="whitespace-nowrap">{usman.phone.label}</span>
              </a>
            ) : null}
            <a
              href={`mailto:${usman.email}`}
              className="text-p-gold block py-1 font-bold"
            >
              {usman.email}
            </a>
          </div>
        </Section>
      ) : null}

      <section className="max-b620:px-6 px-[8vw] py-16">
        <div className="max-w-[900px]">
          <h2 className="mb-8 text-[clamp(30px,4vw,48px)] leading-[1.1] tracking-[-.04em]">
            Questions
          </h2>
          {QUESTIONS.map(item => (
            <details
              key={item.question}
              className="border-p-line border-t py-5 last:border-b"
            >
              <summary className="cursor-pointer text-lg leading-[1.5] font-semibold">
                {item.question}
              </summary>
              <p className="text-p-muted mt-4 mb-0 max-w-[780px] text-base leading-[1.8]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <ContactBand
        heading="Grow the practice. Free up the desk."
        copy="Tell us how your practice runs today. We will recommend where to start."
        ctaHref="/appointment?topic=healthcare-va"
        ctaLabel="Book a healthcare strategy session"
      />
    </PageShell>
  );
}
