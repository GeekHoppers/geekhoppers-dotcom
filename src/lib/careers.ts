import { openRoles, site } from "../data/site";
import { getCmsJobs } from "./cms";
import { markdownToText } from "./markdown";

export type CareerRole = {
  slug: string;
  title: string;
  department: string | null;
  location: string;
  type: string;
  stipend: string | null;
  summary: string | null;
  description: string;
  requirements: string | string[];
  niceToHave: string | string[];
  applySubject: string;
};

/**
 * Jobs published from the admin backend (committed snapshot); site.ts roles are used only
 * until the backend has published for the first time. Applications go straight to HR by
 * email: nothing about candidates is stored on our servers.
 */
export function getRoles(): CareerRole[] {
  const cmsJobs = getCmsJobs();
  if (cmsJobs) return cmsJobs.map((job) => ({ ...job, applySubject: `Application: ${job.title} — Geek Hoppers` }));
  return openRoles.map((role) => ({
    ...role,
    slug: role.id,
    summary: null,
    department: null,
    stipend: role.stipend ?? null,
  }));
}

export const getRolePath = (role: Pick<CareerRole, "slug">) => `/careers/${role.slug}/`;

/** Teaser for the list page: the admin summary, else the start of the description as plain text. */
export function roleTeaser(role: CareerRole, max = 260): string {
  const text = role.summary?.trim() || markdownToText(role.description);
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

export function applicationEmail(role: CareerRole) {
  const body = [
    "Hi Geek Hoppers team,",
    "",
    `I'd like to apply for the ${role.title} role.`,
    "",
    "Name:",
    "Phone:",
    "LinkedIn:",
    "GitHub / portfolio:",
    "Availability / notice period:",
    "",
    "A few lines about what I've built and why this role:",
    "",
    "",
    "(My resume is attached.)",
  ].join("\n");
  const to = site.hrEmail;
  const subject = role.applySubject;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const outlook = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { to, subject, gmail, outlook, mailto };
}

export function jobPostingJsonLd(role: CareerRole) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: markdownToText(role.description),
    employmentType: role.type === "Internship" ? "INTERN" : role.type.toUpperCase().replace("-", "_"),
    hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    },
    directApply: false,
  };
}
