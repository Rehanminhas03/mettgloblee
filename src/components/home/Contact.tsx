import Link from 'next/link';
import { Reveal } from './Reveal';
import { WaIcon } from './WaIcon';
import { SERVICES } from '@/lib/services';
import { AjaxForm } from '@/components/page/AjaxForm';
import { ContactInput } from '@/components/page/ContactInput';
import { PHONE } from '@/lib/navigation';
import { ADDRESS_LINE, MAPS_URL } from '@/lib/site';
import { TimezoneDeskBadge } from '@/components/site/TimezoneDeskBadge';

const SERVICE_OPTIONS = [
  'Not sure yet',
  ...SERVICES.map(service => service.formLabel),
];

const ROW =
  'relative grid grid-cols-[minmax(110px,.65fr)_minmax(0,1fr)_auto] items-center gap-4 border-b border-[rgba(224,188,104,.22)] px-0 py-[18px] transition-colors duration-200 hover:bg-white/[.025] max-b560:grid-cols-[1fr_auto] max-b560:gap-[8px]';
const ROW_LABEL =
  'text-[10px] font-bold uppercase tracking-[.14em] text-[#d5c8aa]';
const ROW_VALUE =
  'font-sans text-[17px] font-medium leading-[1.6] tracking-[-.015em] tabular-nums text-white transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-gold2 max-b560:col-start-1 max-b560:text-[16px]';
const DOT =
  "relative block h-3 w-3 rounded-full border border-[rgba(224,188,104,.7)] transition-[transform,background,box-shadow] duration-[.35s] after:absolute after:inset-0 after:m-auto after:h-1 after:w-1 after:rounded-full after:bg-gold2 after:content-[''] group-hover:scale-[1.35] group-hover:bg-[rgba(224,188,104,.12)] group-hover:shadow-[0_0_0_8px_rgba(224,188,104,.06)] max-b560:col-start-2 max-b560:row-[1/3] max-b560:self-center";

const LABEL =
  'grid content-start gap-[7px] text-[10px] uppercase tracking-[.12em] text-[#d5c8aa]';
const FIELD =
  'w-full rounded-[12px] border border-[rgba(224,188,104,.22)] bg-ink px-[14px] py-[11px] font-[inherit] text-white outline-none focus:border-gold2 focus:shadow-[0_0_0_3px_rgba(224,188,104,.08)]';

/** `.contact`, direct contact rows, the enquiry form and the U.S. line. */
export function Contact() {
  return (
    <section
      id="contact"
      className="min-h-view px-pad max-b900:px-7 max-b900:py-[70px] max-b560:px-6 max-b560:py-[60px] short:py-[13vh] flex flex-col justify-center border-t border-[rgba(224,188,104,.18)] bg-[#090908] bg-[image:radial-gradient(circle_at_86%_10%,rgba(184,137,45,.17),transparent_28%)] py-[13vh] text-white"
    >
      <div className="max-b900:grid-cols-1 max-b900:gap-8 grid grid-cols-[1.1fr_.6fr] items-end gap-[70px]">
        <Reveal>
          <div className="text-gold2 text-[11px] font-extrabold tracking-[.2em] uppercase">
            04 / START A CONVERSATION
          </div>
          <h2 className="short:text-[30px] mb-0 max-w-[1120px] font-sans text-[clamp(26px,2.8vw,40px)] leading-[1.1] font-medium tracking-[-.03em]">
            Bring us the problem.
            <br />
            <span className="text-gold2 font-semibold tracking-[-.035em]">
              We map the next move.
            </span>
          </h2>
        </Reveal>
        <p className="m-0 max-w-[650px] text-base leading-[1.7] text-[#aaa69d]">
          Tell us what is slowing growth, creating operational friction or
          taking too much manual effort. We&rsquo;ll route the conversation to
          the right people.
        </p>
      </div>

      <div className="max-b1100:grid-cols-1 short:mt-6 mt-10 grid grid-cols-[1fr_1.15fr] items-start gap-10">
        <div>
          {/* .contact-actions */}
          <div className="border-t border-[rgba(224,188,104,.22)]">
            <a
              href="https://wa.me/923005193214?text=Hi%20Mett%20Global%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener"
              className={`group ${ROW}`}
            >
              <span
                className={`${ROW_LABEL} max-b560:gap-2 inline-flex items-center gap-[10px]`}
              >
                <WaIcon />
                WhatsApp Mett Global
              </span>
              <b className={ROW_VALUE}>+92 300 5193214</b>
              <i aria-hidden="true" className={DOT} />
            </a>

            <a href={PHONE.href} className={`group ${ROW}`}>
              <span className={ROW_LABEL}>Call</span>
              <b className={ROW_VALUE}>{PHONE.label}</b>
              <i aria-hidden="true" className={DOT} />
            </a>

            <Link href="/appointment" className={`group ${ROW}`}>
              <span className={ROW_LABEL}>Book a meeting</span>
              <b className={ROW_VALUE}>Choose a date &amp; time</b>
              <i aria-hidden="true" className={DOT} />
            </Link>

            <a href="mailto:contact@mettglobal.com" className={`group ${ROW}`}>
              <span className={ROW_LABEL}>Email</span>
              <b className={ROW_VALUE}>contact@mettglobal.com</b>
              <i aria-hidden="true" className={DOT} />
            </a>

            <a href="mailto:rehanminhas@mettglobal.com" className={`group ${ROW}`}>
              <span className={ROW_LABEL}>Email, Rehan Minhas</span>
              <b className={ROW_VALUE}>rehanminhas@mettglobal.com</b>
              <i aria-hidden="true" className={DOT} />
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener"
              className={`group ${ROW}`}
            >
              <span className={ROW_LABEL}>Get directions</span>
              <b className={ROW_VALUE}>{ADDRESS_LINE}</b>
              <i aria-hidden="true" className={DOT} />
            </a>
          </div>

          {/* .us-contact */}
          <div className="border-gold2/50 mt-8 border-l-2 pl-5 text-[14px] leading-[1.7]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="m-0 text-[10px] font-semibold tracking-[.13em] text-[#d5c8aa] uppercase">
                U.S. business development
              </p>
              <TimezoneDeskBadge label="Direct U.S. Desk (CST/EST)" />
            </div>
            <p className="mt-2 mb-0 text-[17px] font-semibold text-white">
              Usman Rafiq
            </p>
            <p className="mt-0 mb-3 text-[13px] text-[#aaa69d]">
              Director · U.S. representative
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 [overflow-wrap:anywhere]">
              <a
                href="https://wa.me/18328580716?text=Hi%20Usman%2C%20I%27d%20like%20to%20discuss%20Mett%20Global%20services."
                target="_blank"
                rel="noopener"
                className="underline"
              >
                WhatsApp
              </a>
              <a href="tel:+18328580716" className="underline whitespace-nowrap">
                Call +1 (832) 858-0716
              </a>
              <a href="mailto:usman@mettglobal.com" className="underline">
                usman@mettglobal.com
              </a>
            </div>
          </div>
        </div>

        {/* .contact-form-wrap */}
        <div className="max-b560:p-6 short:p-6 rounded-[24px] border border-[rgba(224,188,104,.25)] bg-white/[.035] p-8">
          <div>
            <span className="text-gold2 text-[10px] font-black tracking-[.16em]">
              PROJECT ENQUIRY
            </span>
            <h3 className="my-2 text-[26px]">Tell us what you need.</h3>
            <p className="mt-0 mb-5 text-sm leading-[1.6] text-[#aaa69d]">
              Send the brief directly to Mett Global. The form is routed to{' '}
              <strong>contact@mettglobal.com</strong>.
            </p>
          </div>

          <AjaxForm
            tone="dark"
            className="max-b760:grid-cols-1 grid grid-cols-2 gap-3"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Mett Global website enquiry"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
            />

            <label className={LABEL}>
              <span>
                Name <span aria-hidden="true">*</span>
              </span>
              <input
                name="name"
                maxLength={100}
                required
                autoComplete="name"
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              <span>
                Email <span aria-hidden="true">*</span>
              </span>
              <ContactInput
                kind="email"
                dark
                maxLength={254}
                required
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              Company
              <input
                name="company"
                maxLength={120}
                autoComplete="organization"
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              Service
              <select name="service" className={FIELD}>
                {SERVICE_OPTIONS.map(option => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className={`${LABEL} max-b760:col-span-1 col-span-full`}>
              <span>
                Project brief <span aria-hidden="true">*</span>
              </span>
              <textarea
                name="message"
                maxLength={3000}
                required
                placeholder="Tell us the problem, current setup and desired outcome."
                className={`${FIELD} short:min-h-[64px] min-h-[96px] resize-y`}
              />
            </label>
          </AjaxForm>
        </div>
      </div>
    </section>
  );
}
