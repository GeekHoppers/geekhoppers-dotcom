import { inspirations, services, type Inspiration, type Service } from "../data/site";

export type ContactFormField =
  | "fullName"
  | "workEmail"
  | "phone"
  | "company"
  | "serviceLane"
  | "projectType"
  | "timeline"
  | "referenceLink"
  | "inspirationContext"
  | "projectBrief"
  | "privacyConsent"
  | "sourceContext";

const fieldEnvKeys: Record<ContactFormField, string[]> = {
  fullName: ["PUBLIC_GOOGLE_FORM_ENTRY_FULL_NAME"],
  workEmail: ["PUBLIC_GOOGLE_FORM_ENTRY_WORK_EMAIL"],
  phone: ["PUBLIC_GOOGLE_FORM_ENTRY_PHONE"],
  company: ["PUBLIC_GOOGLE_FORM_ENTRY_COMPANY"],
  serviceLane: ["PUBLIC_GOOGLE_FORM_ENTRY_SERVICE_LANE"],
  projectType: ["PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_TYPE"],
  timeline: ["PUBLIC_GOOGLE_FORM_ENTRY_TIMELINE"],
  referenceLink: ["PUBLIC_GOOGLE_FORM_ENTRY_REFERENCE_LINK"],
  inspirationContext: ["PUBLIC_GOOGLE_FORM_ENTRY_INSPIRATION_CONTEXT"],
  projectBrief: ["PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_BRIEF"],
  privacyConsent: ["PUBLIC_GOOGLE_FORM_ENTRY_PRIVACY_CONSENT", "PUBLIC_GOOGLE_FORM_ENTRY_CONSENT"],
  sourceContext: ["PUBLIC_GOOGLE_FORM_ENTRY_SOURCE_CONTEXT"],
};

const verifiedGoogleFormEntries: Record<string, Partial<Record<ContactFormField, string>>> = {
  "1FAIpQLScVaJsJcua5WDri8Cm2JGcCL-Vnq0kuE-8vM1sjTg9K3LUlTw": {
    fullName: "entry.1255992029",
    workEmail: "entry.1853394555",
    phone: "entry.48575215",
    company: "entry.775194170",
    serviceLane: "entry.2125420221",
    projectType: "entry.1903485282",
    timeline: "entry.1289358541",
    referenceLink: "entry.210871435",
    inspirationContext: "entry.2067575591",
    projectBrief: "entry.1393982259",
    privacyConsent: "entry.2122065498",
  },
};

const requiredGoogleFormFields: ContactFormField[] = [
  "fullName",
  "workEmail",
  "phone",
  "projectType",
  "privacyConsent",
];

function getConfiguredEnvValue(envKey: string) {
  const value = import.meta.env[envKey];
  if (typeof value !== "string") return "";

  const trimmed = value.trim();
  if (!trimmed || /X{3,}/i.test(trimmed)) return "";
  return trimmed;
}

function getConfiguredFormId() {
  return getConfiguredEnvValue("PUBLIC_GOOGLE_FORM_ACTION").match(/\/d\/e\/([^/]+)\//)?.[1] ?? "";
}

export function getContactFormAction() {
  const action = getConfiguredEnvValue("PUBLIC_GOOGLE_FORM_ACTION");
  if (!action.startsWith("https://docs.google.com/forms/")) return "";
  return action;
}

export function isContactFormConfigured() {
  return Boolean(getContactFormAction()) && requiredGoogleFormFields.every((field) => getGoogleFormEntryId(field));
}

export function getGoogleFormEntryId(field: ContactFormField) {
  const verifiedEntryId = verifiedGoogleFormEntries[getConfiguredFormId()]?.[field];
  if (verifiedEntryId) return verifiedEntryId;

  for (const envKey of fieldEnvKeys[field]) {
    const value = getConfiguredEnvValue(envKey);
    if (value) return value;
  }

  return "";
}

export function mapContactFormToGoogleEntries(formData: FormData) {
  const fieldMap: Record<ContactFormField, string> = {
    fullName: "Full name",
    workEmail: "Work email",
    phone: "Phone",
    company: "Company",
    serviceLane: "Service lane",
    projectType: "Project type",
    timeline: "Timeline",
    referenceLink: "Reference link",
    inspirationContext: "Inspiration context",
    projectBrief: "Project brief",
    privacyConsent: "Privacy consent",
    sourceContext: "Source context",
  };

  const payload = new FormData();

  for (const [field, formName] of Object.entries(fieldMap) as [ContactFormField, string][]) {
    const entryId = getGoogleFormEntryId(field);
    if (!entryId) continue;

    const value = formData.get(formName);
    if (value == null || value === "") continue;
    payload.append(entryId, String(value));
  }

  return payload;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const namePattern = /^[\p{L}\p{M}'\s.-]+$/u;
const phonePattern = /^[+\d\s().-]+$/;

const serviceLaneOptions = [
  "Digital Engineering",
  "Enterprise AEM",
  "AI & Data",
  "Not Sure Yet",
] as const;

const laneAliases: Record<string, (typeof serviceLaneOptions)[number]> = {
  "digital-engineering": "Digital Engineering",
  digital: "Digital Engineering",
  aem: "Enterprise AEM",
  "adobe-experience-manager": "Enterprise AEM",
  "enterprise-aem": "Enterprise AEM",
  ai: "AI & Data",
  "ai-ml": "AI & Data",
  data: "AI & Data",
  "data-science": "AI & Data",
  "ai-and-data": "AI & Data",
  "ai-and-data-systems": "AI & Data",
  exploratory: "Not Sure Yet",
  "not-sure": "Not Sure Yet",
  "not-sure-yet": "Not Sure Yet",
};

export type ContactPrefill = {
  projectType?: string;
  serviceLane?: string;
  inspiration?: string;
  timeline?: string;
};

export function findServiceByKey(key: string): Service | undefined {
  const normalized = key.trim().toLowerCase();
  if (!normalized) return undefined;

  return services.find(
    (service) =>
      service.slug === normalized ||
      service.id === normalized ||
      service.aliases?.some((alias) => alias === normalized) ||
      service.title.toLowerCase() === normalized,
  );
}

export function findInspirationByKey(key: string): Inspiration | undefined {
  const normalized = key.trim().toLowerCase();
  if (!normalized) return undefined;

  return inspirations.find(
    (item) => item.slug === normalized || item.title.toLowerCase() === normalized,
  );
}

export function resolveServiceLane(laneKey?: string, service?: Service): string | undefined {
  if (laneKey) {
    const normalized = laneKey.trim().toLowerCase();
    if (laneAliases[normalized]) return laneAliases[normalized];

    const directMatch = serviceLaneOptions.find(
      (option) => option.toLowerCase() === normalized,
    );
    if (directMatch) return directMatch;
  }

  if (!service) return undefined;

  if (["ai-ml", "data-science"].includes(service.slug)) return "AI & Data";
  if (service.group === "Adobe Experience Manager") return "Enterprise AEM";
  return "Digital Engineering";
}

export function resolveContactPrefill(params: URLSearchParams): ContactPrefill {
  const prefill: ContactPrefill = {};

  const inspirationKey = (params.get("inspiration") ?? params.get("template"))?.trim();
  const serviceKey = params.get("service")?.trim();
  const laneKey = params.get("lane")?.trim();

  const inspiration = inspirationKey ? findInspirationByKey(inspirationKey) : undefined;
  const service = serviceKey ? findServiceByKey(serviceKey) : undefined;

  if (inspiration) prefill.inspiration = inspiration.title;
  if (service) prefill.projectType = service.title;

  if (laneKey) {
    const normalizedLane = laneKey.trim().toLowerCase();
    prefill.serviceLane = resolveServiceLane(laneKey);

    // Exploratory lane guide → open discussion defaults
    if (["exploratory", "not-sure", "not-sure-yet"].includes(normalizedLane)) {
      if (!prefill.projectType) prefill.projectType = "Discuss Requirements";
      prefill.timeline = "Exploratory";
    }
  } else if (service) {
    prefill.serviceLane = resolveServiceLane(undefined, service);
  } else if (inspiration?.serviceSlugs[0]) {
    const relatedService = findServiceByKey(inspiration.serviceSlugs[0]);
    prefill.serviceLane = resolveServiceLane(undefined, relatedService);
  }

  return prefill;
}

export function validateFullName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Full name is required.";
  if (trimmed.length < 2) return "Enter your full name.";
  if (!namePattern.test(trimmed)) {
    return "Name can only include letters, spaces, hyphens, and apostrophes.";
  }
  return null;
}

export function validateWorkEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Work email is required.";
  if (!emailPattern.test(trimmed)) return "Enter a valid email address.";
  return null;
}

export function validatePhone(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Phone number is required.";

  if (!phonePattern.test(trimmed)) {
    return "Phone number can only include digits, spaces, +, -, (), and .";
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "Enter a valid phone number (7–15 digits).";
  }

  return null;
}

export function validateOptionalUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (!["http:", "https:"].includes(url.protocol)) {
      return "Reference link must start with http:// or https://.";
    }
  } catch {
    return "Enter a valid URL (e.g. https://example.com).";
  }

  return null;
}

export function validateProjectBrief(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length < 20) return "Share a bit more detail (at least 20 characters).";
  return null;
}

export function validateContactForm(form: HTMLFormElement): boolean {
  const fullName = form.querySelector<HTMLInputElement>("#full-name");
  const workEmail = form.querySelector<HTMLInputElement>("#work-email");
  const phone = form.querySelector<HTMLInputElement>("#phone");
  const reference = form.querySelector<HTMLInputElement>("#reference");
  const projectType = form.querySelector<HTMLSelectElement>("#project-type");
  const projectBrief = form.querySelector<HTMLTextAreaElement>("#project-brief");
  const privacyConsent = form.querySelector<HTMLInputElement>("#privacy-consent");

  const checks: Array<[HTMLElement | null, string | null]> = [
    [fullName, fullName ? validateFullName(fullName.value) : "Full name is required."],
    [workEmail, workEmail ? validateWorkEmail(workEmail.value) : "Work email is required."],
    [phone, phone ? validatePhone(phone.value) : "Phone number is required."],
    [reference, reference ? validateOptionalUrl(reference.value) : null],
    [
      projectType,
      projectType?.value.trim() ? null : "Select the closest project type.",
    ],
    [projectBrief, projectBrief ? validateProjectBrief(projectBrief.value) : null],
    [
      privacyConsent,
      privacyConsent?.checked ? null : "Please confirm the privacy consent to continue.",
    ],
  ];

  let valid = true;

  checks.forEach(([field, message]) => {
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) {
      if (message) valid = false;
      return;
    }

    field.setCustomValidity(message ?? "");
    const fieldWrap = field.closest<HTMLElement>(".field, .consent-field");
    const errorEl = fieldWrap?.querySelector<HTMLElement>("[data-field-error]");

    if (message) {
      valid = false;
      fieldWrap?.classList.add("is-invalid");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    } else {
      fieldWrap?.classList.remove("is-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }
  });

  if (!valid) {
    const firstInvalid = form.querySelector<HTMLElement>(
      ".is-invalid input, .is-invalid select, .is-invalid textarea",
    );
    const focusTarget =
      firstInvalid?.closest("[data-enhanced-select]")?.querySelector<HTMLElement>("[data-select-button]") ??
      firstInvalid;
    focusTarget?.scrollIntoView({ behavior: "smooth", block: "center" });
    focusTarget?.focus();
  }

  return valid;
}
