import Link from 'next/link';
import { caseStudies } from '@/content/operations-case-studies';
import { INTERNATIONAL, LOCAL } from '@/lib/portfolio';

/**
 * Three numbers under the hero, each linking to the page that backs it. The
 * project count is read from the published portfolio, so it rises on its own
 * when a case study is added.
 */
export function ProofStrip() {
  const projects = LOCAL.length + INTERNATIONAL.length + caseStudies.length;
  const items = [
    {
      value: '1,000+',
      label: 'verified leads',
      href: '/portfolio/jetour-ittehad',
    },
    {
      value: '£50,000+',
      label: 'recovered in claims',
      href: '/portfolio/claims-recovery',
    },
    {
      value: String(projects),
      label: 'projects published',
      href: '/portfolio',
    },
  ];

  return (
    <section
      aria-label="Results at a glance"
      data-natural
      className="px-pad max-b900:px-7 max-b560:px-6 bg-[#f1ede5] py-8"
    >
      <ul className="max-b760:grid-cols-1 m-0 grid list-none grid-cols-3 gap-4 p-0">
        {items.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full items-baseline gap-3 rounded-2xl border border-[rgba(184,137,45,.3)] bg-white/60 px-6 py-5 transition-colors hover:bg-white"
            >
              <b className="text-[clamp(26px,3vw,38px)] leading-none font-extrabold tracking-[-.04em]">
                {item.value}
              </b>
              <span className="text-[14px] text-[#514d46]">{item.label}</span>
              <span
                aria-hidden="true"
                className="text-gold ml-auto transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
