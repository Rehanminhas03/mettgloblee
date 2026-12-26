import Link from 'next/link';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

/**
 * Clients by field, as plain text. Names stay text until logo permission is
 * in writing. Only list organizations that have approved being referenced.
 */
const FIELDS: { field: string; names: string[] }[] = [
  { field: 'Healthcare, USA', names: ['Serenada Mental Health', 'Prospect Smile'] },
  { field: 'Entertainment, USA', names: ['Glumbum'] },
  { field: 'Transport, USA', names: ["Luxury O'Hare Limo"] },
  {
    field: 'Automotive, Pakistan',
    names: ['Jetour Ittehad', 'Hyundai Islamabad', 'CSM Ittehad'],
  },
  {
    field: 'Industry and tech, Pakistan',
    names: ['Ittehad Steel', 'MyTrackee', 'SFYKEA'],
  },
];

/** `.partners`, clients and partners grouped by field, with one portfolio link. */
export function Partners() {
  return (
    <section
      id="partners"
      data-natural
      className="px-pad max-b900:px-7 max-b560:px-6 short:py-10 flex scroll-mt-24 flex-col bg-[#070706] bg-[image:radial-gradient(circle_at_10%_15%,rgba(184,137,45,.09),transparent_24%),radial-gradient(circle_at_90%_75%,rgba(224,188,104,.055),transparent_28%)] py-12 text-white"
    >
      <SectionHeader
        kicker="02 / Clients & partners"
        dark
        heading={
          <>
            Clients and partners,
            <br />
            <span className="text-gold2">by field.</span>
          </>
        }
      />

      <Reveal>
        <dl className="m-0 border-t border-white/15">
          {FIELDS.map(group => (
            <div
              key={group.field}
              className="max-b760:grid-cols-1 max-b760:gap-1 grid grid-cols-[.4fr_1fr] gap-6 border-b border-white/15 py-5"
            >
              <dt className="text-gold2 text-[11px] font-extrabold tracking-[.16em] uppercase">
                {group.field}
              </dt>
              <dd className="m-0 text-[clamp(18px,2vw,24px)] tracking-[-.02em]">
                {group.names.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 mb-0">
          <Link
            href="/portfolio"
            className="text-gold2 text-sm font-extrabold hover:underline"
          >
            See the portfolio →
          </Link>
        </p>
      </Reveal>
    </section>
  );
}
