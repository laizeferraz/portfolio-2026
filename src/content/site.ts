// Shared identity, contact details and links. Change them here, not in
// components, so the site, metadata and structured data always agree.

/** The live domain, with no trailing slash. Sitemap, robots and metadata use it. */
export const SITE_URL = "https://laizeferraz.com";

/**
 * Home page title and meta description, approved by Laize. The title stays
 * under 60 characters and the description under 160, so Google shows both
 * in full.
 */
export const HOME_TITLE =
  "Laize Ferraz | Frontend Engineer, React & Accessibility";
export const HOME_DESCRIPTION =
  "Frontend engineer building accessible React interfaces and component libraries, from healthcare SaaS to edtech. Available now in Australia, remote or hybrid.";

export const NAME = "Laize Ferraz";
export const JOB_TITLE = "Frontend Software Engineer";
export const TAGLINE =
  "I build accessible React interfaces — and the component libraries behind them.";
export const AVAILABILITY =
  "Available now · Sunshine Coast, QLD · Australian citizen";

/** Her full-size photo in /public, for the JSON-LD `image` (search engines want a large one). */
export const PORTRAIT_SRC = "/portfolio-photo.avif";

/**
 * A 192 px wide copy for the 64 px sidebar portrait (3× for sharp phone
 * screens). Next.js serves the full-size AVIF as it is instead of shrinking
 * it, so the page needs its own small file.
 */
export const PORTRAIT_SMALL_SRC = "/portfolio-photo-small.avif";

export const EMAIL = "hello@laizeferraz.com";
export const MAILTO = `mailto:${EMAIL}`;

export const LINKEDIN_URL = "https://www.linkedin.com/in/laize-ferraz/";
export const GITHUB_URL = "https://github.com/laizeferraz";

/** The one place the résumé URL lives. Old URLs redirect here. */
export const RESUME_URL = "/files/laize-ferraz-resume.pdf";

/**
 * File size shown next to résumé links. Update it when the PDF changes
 * (public/files/laize-ferraz-resume.pdf, 66,563 bytes).
 */
export const RESUME_SIZE: string | null = "65 KB";

/**
 * The home page sections, in page order. The section nav and the
 * section ids both come from here, so the links can't point nowhere.
 */
export const HOME_SECTIONS = [
  { id: "about", label: "About", heading: "About" },
  { id: "experience", label: "Experience", heading: "Experience" },
  { id: "work", label: "Work", heading: "Selected work" },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]["id"];
