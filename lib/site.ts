/* Site-wide settings: the main address, the default description, and share images. */

/** The main address (Vercel's primary domain). Every absolute link and share image uses it. */
export const SITE = "https://www.emmanueladedeji.com";

/** Used where a page has no description of its own, and in link previews of the home page. */
export const DESCRIPTION =
  "Product leader for B2B SaaS, marketplaces and AI. Built products across RegTech, fintech, AgriTech and government, led remote teams of 40+, and grew a compliance platform to 300+ organisations.";

/** The home page title, also the default title in browser tabs and link previews. */
export const HOME_TITLE = "Emmanuel Adedeji · Product leader, B2B SaaS & AI";

/**
 * The picture shown when a page is shared on WhatsApp, LinkedIn, Slack or email.
 * Each case study and post has its own card in public/og/ (made by scripts/share-images.mjs);
 * every other page uses the home card.
 */
export function shareImage(slug = "home") {
  return {
    url: `/og/${slug}.jpg`,
    width: 1200,
    height: 630,
    alt: HOME_TITLE,
  };
}
