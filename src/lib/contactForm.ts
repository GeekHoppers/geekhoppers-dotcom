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
  "projectBrief",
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
