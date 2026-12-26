import Link from 'next/link';
import { Section, SectionHead } from './ui';
import { Workflow } from './case';

const STEPS = [
  { label: 'Brief', note: 'One audience and one job for the video.' },
  {
    label: 'Character and style',
    note: 'A sheet that keeps every episode consistent.',
  },
  { label: 'Episodes in batches', note: 'Written, produced and checked.' },
  { label: 'Publish and review', note: 'Posted daily, reviewed every week.' },
];

const STANDARDS = [
  'A person reviews every video before it is published.',
  'Realistic AI video is labelled where the platform requires it.',
  'No real brand names or logos appear without permission.',
];

/** How it works and the standards, between the task list and the questions. */
export function VideoStudioSections() {
  return (
    <>
      <Section>
        <SectionHead heading="How it works.">
          Four steps from the brief to a daily publishing rhythm.
        </SectionHead>
        <Workflow
          steps={STEPS.map((step, index) => ({
            num: String(index + 1).padStart(2, '0'),
            label: `${step.label}. ${step.note}`,
          }))}
        />
      </Section>

      <Section className="!pt-4">
        <Link
          href="/portfolio/glumbum"
          className="border-p-line hover:border-p-gold max-b620:p-6 block rounded-[24px] border bg-white p-8 transition-colors"
        >
          <small className="text-p-gold text-[10px] font-black tracking-[.16em]">
            IN PRACTICE
          </small>
          <h3 className="mt-3 mb-2 text-[24px] leading-[1.2] tracking-[-.03em]">
            Glumbum
          </h3>
          <p className="text-p-muted m-0 max-w-[780px] leading-[1.7]">
            A daily animated series: 28 videos in the launch month, posted on
            TikTok, Instagram, Facebook and YouTube.
          </p>
          <span className="text-p-gold mt-4 block text-xs font-black">
            View the case study →
          </span>
        </Link>
      </Section>

      <Section className="bg-[#f6f1e7]">
        <SectionHead heading="Our standards.">
          What we hold to on every video we publish.
        </SectionHead>
        <ul className="max-b900:grid-cols-1 m-0 grid list-none grid-cols-3 gap-x-10 gap-y-4 p-0">
          {STANDARDS.map(item => (
            <li
              key={item}
              className="before:text-p-gold relative pl-6 text-[16px] leading-[1.65] text-[#3d3a34] before:absolute before:left-0 before:content-['✓']"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
