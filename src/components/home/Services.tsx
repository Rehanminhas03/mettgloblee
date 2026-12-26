import Link from 'next/link';
import { SERVICES, type Service } from '@/lib/services';
import {
  CARD_COPY,
  CARD_TITLE,
  CardCta,
  CardTop,
  TickList,
  TONES,
  ToneCard,
  type Tone,
} from '@/components/ui/ToneCard';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

/** Tone rhythm for the three lead services: dark, light, cream. */
const TONE_BY_NUM: Record<string, Tone> = {
  '01': 'dark',
  '02': 'light',
  '03': 'cream',
  '04': 'dark',
  '05': 'light',
  '06': 'cream',
};

/**
 * A compact service card: one line and four key points. The service page
 * holds everything else.
 */
function ServiceCard({ service }: { service: Service }) {
  const tone = TONE_BY_NUM[service.num] ?? 'light';

  return (
    <Reveal className="h-full">
      <ToneCard tone={tone} href={service.href} className="min-h-[380px]">
        <CardTop tone={tone} label="SERVICE" num={service.num} />

        <h3 className={`${CARD_TITLE} short:mt-4 mt-8 mb-3 max-w-[480px]`}>
          {service.title}
        </h3>
        <p className={`${CARD_COPY} max-w-[480px] ${TONES[tone].copy}`}>
          {service.short}
        </p>

        <div
          className={`short:mt-4 short:pt-4 mt-6 border-t pt-5 ${TONES[tone].rule}`}
        >
          <TickList tone={tone} items={service.cardPoints} className="" />
        </div>

        <CardCta tone={tone}>Explore {service.title}</CardCta>
      </ToneCard>
    </Reveal>
  );
}

/** A fine gold rule that separates one block of the page from the next. */
function Divider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(184,137,45,.55),transparent)]"
    />
  );
}

/**
 * `.services`, three lead services as compact cards and the rest in a slim
 * row. The sections keep their natural height (no forced full screen) so the
 * gap between the rows stays even. A gold rule separates the hero above from
 * the first row.
 */
export function Services() {
  const lead = SERVICES.filter(service => service.lead);
  const also = SERVICES.filter(service => !service.lead);

  return (
    <>
      <section
        id="services"
        data-natural
        className="px-pad max-b900:px-7 max-b560:px-6 flex flex-col bg-[#f1ede5] pb-8"
      >
        <Divider />
        <div className="pt-[clamp(56px,9vh,96px)]">
          <SectionHeader
            kicker="01 / Services"
            heading={
              <>
                Marketing, AI video{' '}
                <span className="text-gold font-serif font-normal">
                  and virtual assistants.
                </span>
              </>
            }
          />

          <div className="max-b1000:grid-cols-1 grid grid-cols-3 gap-6">
            {lead.map(service => (
              <ServiceCard key={service.href} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="services-more"
        data-natural
        aria-label="Also offered"
        className="px-pad max-b900:px-7 max-b560:px-6 bg-[#f1ede5] pt-0 pb-[clamp(56px,9vh,96px)]"
      >
        <div className="border-t border-[rgba(184,137,45,.35)] pt-6">
          <p className="mb-4 text-[10px] font-black tracking-[.2em] text-[#8a6a1f]">
            ALSO OFFERED
          </p>
          <ul className="max-b900:grid-cols-1 m-0 grid list-none grid-cols-3 gap-4 p-0">
            {also.map(service => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="block h-full rounded-2xl border border-[rgba(184,137,45,.3)] bg-white/60 p-5 transition-colors hover:bg-white"
                >
                  <span className="block text-[17px] font-semibold tracking-[-.02em]">
                    {service.title}
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.55] text-[#514d46]">
                    {service.short}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
