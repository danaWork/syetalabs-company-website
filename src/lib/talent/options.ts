export const FIELDS = [
  "Software engineering",
  "Data and AI",
  "QA and testing",
  "DevOps and cloud",
  "Design",
  "Project management",
  "Finance and accounting",
  "Marketing and sales",
  "Customer support",
  "Data entry and admin",
  "Other",
] as const;

export const LEVELS = ["Junior", "Mid-level", "Senior", "Associate tech lead", "Tech lead", "Manager"] as const;

export const ENGLISH = ["Basic", "Good", "Fluent"] as const;

export const AVAILABILITY = {
  now: "Available now",
  from: "Available from a date",
  no: "Not available",
  // Only for profiles our team adds from a CV, until the person tells us.
  unknown: "Not confirmed yet",
} as const;
export type Availability = keyof typeof AVAILABILITY;

export const STATUSES = { new: "To review", approved: "Approved", hidden: "Hidden" } as const;
export type Status = keyof typeof STATUSES;

// Netlify functions accept about 4.5 MB of file per request.
export const MAX_CV_BYTES = 4 * 1024 * 1024;
export const CV_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
