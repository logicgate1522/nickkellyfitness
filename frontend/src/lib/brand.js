// The site's display name and logo — used in titles and the admin UI (sign-in page, sidebar).
// Set NEXT_PUBLIC_SITE_NAME, or replace the fallback below. SITE_LOGO: a logo for light backgrounds, SITE_LOGO_ON_DARK:
// one for the dark sidebar and a dark sign-in page (paths under /public, e.g. "/brand/logo.png"); "" shows the name.
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Nick Kelly Fitness";
export const SITE_LOGO = "/brand/logo-full-light.png";
export const SITE_LOGO_ON_DARK = "/brand/logo-full-dark.png";
