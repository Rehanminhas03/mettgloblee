/**
 * Site-wide constants, carried over from the original static build.
 *
 * The old Vite build injected the analytics and consent behaviour through a
 * `transformIndexHtml` plugin in `vite.config.ts`; here they are plain data
 * consumed by the App Router.
 */

export const SITE_URL = 'https://www.mettglobal.com';

/** Google Analytics 4 measurement ID (was hard-coded in the Vite plugin). */
export const GA_MEASUREMENT_ID = 'G-PCBE7G3NXQ';

/** localStorage key shared by the cookie banner and the analytics loader. */
export const CONSENT_STORAGE_KEY = 'mett_cookie_consent';

/** Window event that reopens the cookie banner (footer "Cookie settings"). */
export const COOKIE_SETTINGS_EVENT = 'mett:cookie-settings';

/** The one short line used in the footer and the site data. */
export const BRAND_LINE =
  'Marketing, AI video and virtual assistants for growing businesses.';

/** Office address and its Google Maps link. */
export const ADDRESS_LINE =
  'Elevé, 2nd Floor, Plot No. 17, F-6 Markaz, Islamabad 44200, Pakistan';
/** Structured address parts for JSON-LD, matching `ADDRESS_LINE`. */
export const ADDRESS_PARTS = {
  streetAddress: 'Elevé, 2nd Floor, Plot No. 17, F-6 Markaz',
  addressLocality: 'Islamabad',
  postalCode: '44200',
  addressCountry: 'PK',
} as const;
/** Business Profile share link supplied by the owner. */
export const BUSINESS_PROFILE_URL = 'https://share.google/4dQhYgKMuqcFVdiuL';
/**
 * Map link for the office. A Google Maps search for the address, so it always
 * lands on the F-6 Markaz location. Swap for a pinned short link once the
 * Business Profile for the new office exists.
 */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;

/**
 * Official social profiles. The footer, the About page and the Organization
 * `sameAs` list all read from here so they cannot drift apart.
 */
export const SOCIAL_URLS = {
  linkedin: 'https://www.linkedin.com/company/mett-global/',
  facebook: 'https://www.facebook.com/mettglobal',
  instagram: 'https://www.instagram.com/mettglobal',
  tiktok: 'https://www.tiktok.com/@mett.global',
  youtube: 'https://youtube.com/@mettglobal',
  pinterest: 'https://www.pinterest.com/mettglobalinc',
  x: 'https://x.com/mettglobal',
  clutch: 'https://clutch.co/profile/mett-global',
  crunchbase: 'https://www.crunchbase.com/organization/mett-global',
  trustpilot: 'https://www.trustpilot.com/review/mettglobal.com',
} as const;

export const SOCIAL_PROFILES = [
  { label: 'Google Business', href: BUSINESS_PROFILE_URL },
  { label: 'LinkedIn', href: SOCIAL_URLS.linkedin },
  { label: 'Facebook', href: SOCIAL_URLS.facebook },
  { label: 'Instagram', href: SOCIAL_URLS.instagram },
  { label: 'TikTok', href: SOCIAL_URLS.tiktok },
  { label: 'YouTube', href: SOCIAL_URLS.youtube },
  { label: 'Pinterest', href: SOCIAL_URLS.pinterest },
  { label: 'X', href: SOCIAL_URLS.x },
  { label: 'Clutch', href: SOCIAL_URLS.clutch },
  { label: 'Crunchbase', href: SOCIAL_URLS.crunchbase },
  { label: 'Trustpilot', href: SOCIAL_URLS.trustpilot },
];

/** Same inbox, via FormSubmit's background (AJAX) endpoint, no redirect. */
export const FORM_AJAX_ENDPOINT =
  'https://formsubmit.co/ajax/contact@mettglobal.com';
