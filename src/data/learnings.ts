/**
 * Learnings: courses and certifications.
 *
 * To add one, append an entry. Only `title` and `issuer` are required.
 * - date:        "YYYY-MM" or "YYYY-MM-DD" (sorted newest first; entries without a date go last)
 * - description: one short sentence about what you learned
 * - link:        public certificate URL (e.g. Udemy / Credly verification page)
 * - image:       certificate photo placed in /public/learnings/, e.g. "/learnings/product-discovery.jpg"
 */
export type Learning = {
  title: string;
  issuer: string;
  date?: string;
  description?: string;
  link?: string;
  image?: string;
};

export const learnings: Learning[] = [
  { title: "Product Management Basics", issuer: "Pendo" },
  { title: "Product Discovery", issuer: "Pendo" },
  { title: "Product Analytics Certification", issuer: "Pendo" },
  { title: "Product-Led Certification", issuer: "Pendo" },
  { title: "Introduction to Agile & Scrum for Product Owners", issuer: "Udemy" },
  { title: "Business Analysis Fundamentals (IIBA-endorsed)", issuer: "Udemy" },
  { title: "Business Analysis: Developing Requirements", issuer: "Udemy" },
  { title: "Presentation Skills: Master Confident Presentations", issuer: "Udemy" },
];

export function formatLearningDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    ...(d ? { day: "numeric" } : {}),
    timeZone: "UTC",
  });
}

export function sortedLearnings() {
  return [...learnings].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}
