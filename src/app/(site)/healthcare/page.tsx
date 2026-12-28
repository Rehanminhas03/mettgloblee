import Link from 'next/link';
import { PageShell } from '@/components/page/PageShell';
import { PageHero, HeroAccent } from '@/components/page/PageHero';
import { ContactBand } from '@/components/page/ContactBand';
import { Btn, Section, SectionHead } from '@/components/page/ui';
import { Workflow } from '@/components/page/case';
import { WorkCardGrid } from '@/components/site/WorkCards';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata, pageJsonLd } from '@/lib/seo';
import { INTERNATIONAL } from '@/lib/portfolio';
import { PHONE } from '@/lib/navigation';

export const metadata = pageMetadata('/healthcare');

const CARD = 'border-p-line rounded-3xl border bg-white p-8';
const EYEBROW = 'text-p-gold text-[10px] font-black tracking-[.16em]';
const TICK =
  "before:text-p-gold relative pl-6 text-[16px] leading-[1.65] text-[#3d3a34] before:absolute before:left-0 before:content-['✓']";

const FRONT_DESK = [
  'Calls ring while staff are checking patients in.',
  'Referrals and faxes wait for someone to find the time.',
  'Confirmations, reschedules and cancellations pile up.',
  'Balances and follow-ups slip between busy days.',
];

const TASKS = [
  {
    title: 'Calls and scheduling',
    copy: 'Patient calls, confirmations, rescheduling and cancellations, so the calendar stays full and accurate.',
  },
  {
    title: 'New patient intake',
    copy: 'Patient details and insurance information collected and entered into your systems.',
  },
  {
    title: 'Referrals and messages',
    copy: 'Referrals, faxes, email and provider communication followed up instead of left in a queue.',
  },
  {
    title: 'Letters, forms and records',
    copy: 'Routine documents, reports and chart records prepared for your team to review.',
  },
  {
    title: 'Balances and follow-up',
    copy: 'Statements, billing questions and collections follow-up handled consistently.',
  },
  {
    title: 'Labs and refills',
    copy: 'Orders and refill requests prepared and routed to your provider for approval.',
  },
];

const PROVIDER_ONLY = [
  'Medical advice and clinical decisions',
  'Approving refills and lab orders',
  'Approving referrals',
  'Reviewing and signing clinical notes',
];

const STEPS = [
  'A call to map your front-desk work.',
  'Agreement and Business Associate Agreement signed.',
  'Individual logins issued for each assistant.',
  'Work begins, with backup cover during leave.',
];

const PROTECTION = [
  'A Business Associate Agreement is signed before any patient information is accessed.',
  'Each assistant uses individual logins, limited to what the work needs.',
  'Patient information is not copied or stored outside your systems unless you authorise it in writing.',
  'Any suspected security incident is reported to you promptly.',
  'Assistants work remotely from Pakistan.',
];

const TERMS = [
  { label: 'Fee', value: 'A fixed monthly fee per assistant' },
  { label: 'Setup', value: 'No setup charge' },
  { label: 'Commitment', value: 'Month to month, with 30 days’ notice' },
  { label: 'Pricing', value: 'On request' },
];

const QUESTIONS = [
  {
    question: 'What does a healthcare virtual assistant do?',
    answer:
      'A dedicated assistant handles front-desk administration inside your own systems: calls and scheduling, new patient intake, referrals and messages, letters and records, balance follow-up, and lab and refill requests routed to your provider. The work is administrative only.',
  },
  {
    question: 'Do you give medical advice or make clinical decisions?',
    answer:
      'No. Assistants do not give medical advice or make clinical decisions. Refills, lab orders, referrals and clinical notes are reviewed and approved by your licensed providers.',
  },
  {
    question: 'Do you sign a BAA?',
    answer:
      'Yes. We work as a business associate under a signed agreement and follow the safeguards in it. It is signed before any patient information is accessed.',
  },
  {
    question: 'Which systems do assistants work in?',
    answer:
      'Your own. Each assistant gets individual logins, limited to what the work needs, and patient information stays in your systems unless you authorise otherwise in writing.',
  },
  {
    question: 'Where are the assistants based, and what hours do they work?',
    answer:
      'Assistants work remotely from Pakistan. The days, hours and time zone are agreed with each practice before the start, and backup cover is arranged for leave.',
  },
  {
    question: 'How much billing support is included?',
    answer:
      'Billing support covers statements, billing questions and collections follow-up. Ask us on a call if your practice needs something more specific.',
  },
  {
    question: 'How does pricing and the contract work?',
    answer:
      'A fixed monthly fee per assistant, with no setup charge. It runs month to month, and you can add or remove an assistant from the next monthly billing period with 30 days’ written notice. Pricing is shared on request.',
  },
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

export default function HealthcarePage() {
  const serenada = INTERNATIONAL.filter(
    card => card.brand === 'SERENADA MENTAL HEALTH',
  );
  const prospect = INTERNATIONAL.filter(card => card.brand === 'PROSPECT SMILE');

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
          <span className="flex flex-wrap gap-3">
            <Btn href="/appointment?topic=healthcare-va" variant="dark">
              Book a healthcare strategy session
            </Btn>
            <Btn href="#assistants">See what an assistant handles</Btn>
          </span>
        }
      >
        Marketing and virtual assistants for US healthcare practices, from one
        team. Grow the patient list, and free your front desk to focus on the
        patients in the room.
      </PageHero>

      {/* The problem, in the practice's own terms */}
      <Section className="!pt-4">
        <SectionHead heading="Where the front desk gets stretched.">
          Most practices do not lack good staff. They lack hours. The same few
          people carry every one of these at once.
        </SectionHead>
        <ul className="max-b760:grid-cols-1 m-0 grid list-none grid-cols-2 gap-x-10 gap-y-4 p-0">
          {FRONT_DESK.map(item => (
            <li key={item} className={TICK}>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* Two ways we help */}
      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="Two ways we help.">
          Start with either one. Both work from the same team.
        </SectionHead>
        <div className="max-b900:grid-cols-1 grid grid-cols-2 gap-5">
          <Link
            href="/digital-marketing-growth"
            className={`${CARD} hover:border-p-gold flex flex-col transition-colors`}
          >
            <small className={EYEBROW}>GROW</small>
            <h3 className="mt-4 mb-6 text-[24px] leading-[1.25] tracking-[-.03em]">
              Websites, local SEO and ads that bring patients to your practice.
            </h3>
            <span className="text-p-gold mt-auto text-xs font-black">
              Marketing &amp; Growth →
            </span>
          </Link>
          <Link
            href="/healthcare-virtual-assistants"
            className={`${CARD} hover:border-p-gold flex flex-col transition-colors`}
          >
            <small className={EYEBROW}>RUN</small>
            <h3 className="mt-4 mb-6 text-[24px] leading-[1.25] tracking-[-.03em]">
              Dedicated assistants for calls, scheduling, intake and billing
              follow-up.
            </h3>
            <span className="text-p-gold mt-auto text-xs font-black">
              Healthcare Virtual Assistants →
            </span>
          </Link>
        </div>
      </Section>

      {/* What an assistant handles */}
      <div id="assistants" className="scroll-mt-24">
        <Section>
          <SectionHead heading="What your assistant handles.">
            One dedicated assistant, working inside your systems on an agreed
            schedule. Administrative support only.
          </SectionHead>
          <div className="max-b900:grid-cols-2 max-b620:grid-cols-1 grid grid-cols-3 gap-4">
            {TASKS.map((task, index) => (
              <div key={task.title} className={CARD}>
                <small className={EYEBROW}>
                  {String(index + 1).padStart(2, '0')}
                </small>
                <h3 className="mt-3 mb-2 text-[20px] leading-[1.25] tracking-[-.02em]">
                  {task.title}
                </h3>
                <p className="text-p-muted m-0 text-[15px] leading-[1.65]">
                  {task.copy}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Boundaries */}
      <Section className="!pt-0">
        <div className="border-p-line max-b620:p-6 rounded-[24px] border border-l-[3px] border-l-[#b8892d] bg-[#f6f1e7] p-8">
          <small className={EYEBROW}>WHAT STAYS WITH YOUR PROVIDERS</small>
          <p className="mt-3 mb-5 max-w-[780px] text-[18px] leading-[1.7]">
            Assistants do not give medical advice or make clinical decisions.
            Your licensed providers review and approve:
          </p>
          <ul className="max-b620:grid-cols-1 m-0 grid list-none grid-cols-2 gap-x-10 gap-y-3 p-0">
            {PROVIDER_ONLY.map(item => (
              <li key={item} className={TICK}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Proof */}
      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="In practice.">
          Published work for healthcare practices in Texas and Illinois.
        </SectionHead>
        <WorkCardGrid items={[...serenada, ...prospect]} cols={2} />
        <p className="mt-8 mb-0">
          <Link
            href="/insight-healthcare-clinic-local-seo"
            className="text-p-gold text-sm font-black"
          >
            Read the guide: local SEO for healthcare clinics →
          </Link>
        </p>
      </Section>

      {/* How it starts */}
      <Section>
        <SectionHead heading="How it starts.">
          Four steps from the first call to a working assistant.
        </SectionHead>
        <Workflow
          steps={STEPS.map((label, index) => ({
            num: String(index + 1).padStart(2, '0'),
            label,
          }))}
        />
      </Section>

      {/* Data protection */}
      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="How your data is protected.">
          Administrative support, inside your systems, under a signed agreement.
        </SectionHead>
        <ul className="max-b900:grid-cols-1 m-0 grid list-none grid-cols-2 gap-x-10 gap-y-4 p-0">
          {PROTECTION.map(item => (
            <li key={item} className={TICK}>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 mb-0">
          <Link href="/trust" className="text-p-gold text-sm font-black">
            More on how we protect your business →
          </Link>
        </p>
      </Section>

      {/* Terms */}
      <Section>
        <SectionHead heading="Simple terms.">
          One fixed fee per assistant, with no setup charge and no lock-in.
        </SectionHead>
        <dl className="max-b900:grid-cols-2 max-b620:grid-cols-1 m-0 grid grid-cols-4 gap-3">
          {TERMS.map(term => (
            <div key={term.label} className={`${CARD} !p-6`}>
              <dt className={EYEBROW}>{term.label.toUpperCase()}</dt>
              <dd className="m-0 mt-2 text-[17px] leading-[1.35] font-bold">
                {term.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Questions */}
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

      {/* Contact */}
      <Section className="!pt-0">
        <div className={`${CARD} max-w-[560px]`}>
          <small className={EYEBROW}>HEALTHCARE ENQUIRIES</small>
          <h2 className="my-3 text-[26px]">Rehan Minhas</h2>
          <a
            href="mailto:rehanminhas@mettglobal.com"
            className="text-p-gold block py-1 font-bold"
          >
            rehanminhas@mettglobal.com
          </a>
          <a href={PHONE.href} className="text-p-gold block py-1 font-bold">
            Call <span className="whitespace-nowrap">{PHONE.label}</span>
          </a>
        </div>
      </Section>

      <ContactBand
        heading="Grow the practice. Free up the desk."
        copy="Tell us how your practice runs today. We will recommend where to start."
        ctaHref="/appointment?topic=healthcare-va"
        ctaLabel="Book a healthcare strategy session"
      />
    </PageShell>
  );
}
