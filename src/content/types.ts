/**
 * Content types for the portfolio. All content lives in ./portfolio.ts.
 *
 * Convention: an empty string ("") or empty array means "not provided yet".
 * Components render a clearly labelled placeholder (or hide the element,
 * for links) instead of showing broken or invented information.
 */

export type Link = { label: string; href: string };

export type Profile = {
  name: string;
  initials: string;
  headline: string;
  location: string;
  intro: string;
  /** Path under /public, e.g. "/images/profile.jpg". Empty = placeholder. */
  photo: string;
  email: string;
  github: string;
  linkedin: string;
  siteUrl: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  icon:
    | "code"
    | "layout"
    | "server"
    | "database"
    | "brain"
    | "workflow"
    | "wrench"
    | "lightbulb";
  skills: string[];
};

export type Experience = {
  id: string;
  organization: string;
  role: string;
  /** e.g. "Jan 2026 – Jun 2026". Empty = "Dates to be added". */
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  website?: string;
  /** Optional slug of a related case study in projects. */
  caseStudy?: string;
};

export type Screenshot = {
  /** Path under /public. Empty = labelled placeholder. */
  src: string;
  alt: string;
  /** Shown on the placeholder so you know which image to supply. */
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  kind: "Personal project" | "Academic project" | "Internship case study" | "Research project" | "Internship assignment";
  featured?: boolean;
  overview: string;
  problem: string;
  solution: string;
  objectives?: string[];
  /** Your individual contributions. Empty = placeholder shown. */
  contributions: string[];
  stack: string[];
  /** Implemented and working today. */
  features: string[];
  /** Planned, not yet built. Shown in a separate, clearly labelled list. */
  futureEnhancements: string[];
  /** Verified, measurable outcomes only. */
  results: { label: string; value: string }[];
  /** Optional context shown under the results. */
  resultsNote?: string;
  /** Optional demo video under /public. */
  demoVideo?: { src: string; poster?: string; caption: string };
  screenshots: Screenshot[];
  /** Leave empty to hide the button. */
  githubUrl: string;
  liveUrl: string;
  /** Optional company website, shown as a secondary button. */
  companyUrl?: string;
  /** Button text for liveUrl. Defaults to "Open live demo". */
  liveLabel?: string;
  /** Renders the NeuroInsight architecture diagram on the detail page. */
  diagram?: "neuroinsight";
  confidentialityNote?: string;
  relatedResearch?: boolean;
};

export type Publication = {
  title: string;
  venue: string;
  venueShort: string;
  /** e.g. "Accepted", "Presented", "Published". Empty = "Status to be confirmed". */
  status: string;
  date: string;
  authors: string;
  abstract: string;
  doiUrl: string;
  pdfUrl: string;
  projectSlug: string;
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string[];
};

export type Achievement = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  /** Path under /public to an image or PDF. Empty = "Certificate to be added". */
  certificate: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  /** Path under /public to the certificate PDF or image. Empty = placeholder. */
  certificate: string;
  /** Optional image preview (webp/png) shown in the viewer. */
  preview?: string;
  credentialId?: string;
  verifyUrl?: string;
  kind?: "Course" | "Internship" | "Web Development";
  /** Optional issuer brand mark shown next to the issuer name. */
  logo?: "freecodecamp";
};

export type Resume = {
  /** Path under /public. */
  file: string;
  /** Set to true once the PDF exists at `file`. */
  available: boolean;
  updated: string;
};
