import Link from 'next/link';
import { Section, SectionHead } from './ui';
import { Workflow } from './case';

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

/**
 * The sections that sit between the task list and the questions on the
 * Healthcare Virtual Assistants page. No certification or compliance badge
 * is claimed here: only what the agreement and the working setup state.
 */
export function VirtualAssistantSections() {
  return (
    <>
      <Section className="!pt-4">
        <div className="border-p-line bg-[#f6f1e7] max-b620:p-6 rounded-[24px] border border-l-[3px] border-l-[#b8892d] p-8">
          <small className="text-p-gold text-[10px] font-black tracking-[.16em]">
            WHAT STAYS WITH YOUR PROVIDERS
          </small>
          <p className="mt-3 mb-0 max-w-[780px] text-[18px] leading-[1.7]">
            Assistants do not give medical advice or make clinical decisions.
            Refills, lab orders, referrals and clinical notes are reviewed and
            approved by your licensed providers.
          </p>
        </div>
      </Section>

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

      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="How your data is protected.">
          Administrative support, inside your systems, under a signed agreement.
        </SectionHead>
        <ul className="max-b900:grid-cols-1 m-0 grid list-none grid-cols-2 gap-x-10 gap-y-4 p-0">
          {PROTECTION.map(item => (
            <li
              key={item}
              className="before:text-p-gold relative pl-6 text-[16px] leading-[1.65] text-[#3d3a34] before:absolute before:left-0 before:content-['✓']"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-4">
        <Link
          href="/portfolio/serenada-mental-health"
          className="border-p-line hover:border-p-gold max-b620:p-6 block rounded-[24px] border bg-white p-8 transition-colors"
        >
          <small className="text-p-gold text-[10px] font-black tracking-[.16em]">
            IN PRACTICE
          </small>
          <h3 className="mt-3 mb-2 text-[24px] leading-[1.2] tracking-[-.03em]">
            Serenada Mental Health, Texas
          </h3>
          <p className="text-p-muted m-0 max-w-[780px] leading-[1.7]">
            Two dedicated virtual assistants for calls, scheduling, intake and
            billing follow-up.
          </p>
          <span className="text-p-gold mt-4 block text-xs font-black">
            View the case study →
          </span>
        </Link>
      </Section>

      <Section>
        <SectionHead heading="Simple terms.">
          One fixed fee per assistant, with no setup charge and no lock-in.
        </SectionHead>
        <div className="border-p-line max-b620:p-6 rounded-[24px] border bg-white p-8">
          <p className="m-0 max-w-[780px] text-[18px] leading-[1.7]">
            A fixed monthly fee per assistant. No setup charge. Month to month,
            with 30 days’ notice.
          </p>
          <p className="text-p-gold mt-4 mb-0 text-[13px] font-black tracking-[.1em] uppercase">
            Pricing on request
          </p>
        </div>
      </Section>
    </>
  );
}
