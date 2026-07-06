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

const fieldEnvKeys: Record<ContactFormField, string> = {
  fullName: "PUBLIC_GOOGLE_FORM_ENTRY_FULL_NAME",
  workEmail: "PUBLIC_GOOGLE_FORM_ENTRY_WORK_EMAIL",
  phone: "PUBLIC_GOOGLE_FORM_ENTRY_PHONE",
  company: "PUBLIC_GOOGLE_FORM_ENTRY_COMPANY",
  serviceLane: "PUBLIC_GOOGLE_FORM_ENTRY_SERVICE_LANE",
  projectType: "PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_TYPE",
  timeline: "PUBLIC_GOOGLE_FORM_ENTRY_TIMELINE",
  referenceLink: "PUBLIC_GOOGLE_FORM_ENTRY_REFERENCE_LINK",
  inspirationContext: "PUBLIC_GOOGLE_FORM_ENTRY_INSPIRATION_CONTEXT",
  projectBrief: "PUBLIC_GOOGLE_FORM_ENTRY_PROJECT_BRIEF",
  privacyConsent: "PUBLIC_GOOGLE_FORM_ENTRY_PRIVACY_CONSENT",
  sourceContext: "PUBLIC_GOOGLE_FORM_ENTRY_SOURCE_CONTEXT",
};

export function getContactFormAction() {
  return import.meta.env.PUBLIC_GOOGLE_FORM_ACTION?.trim() || "";
}

export function isContactFormConfigured() {
  return Boolean(getContactFormAction());
}

export function getGoogleFormEntryId(field: ContactFormField) {
  const envKey = fieldEnvKeys[field];
  const value = import.meta.env[envKey];
  return typeof value === "string" ? value.trim() : "";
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