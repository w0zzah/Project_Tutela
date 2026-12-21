/**
 * Main Page Sections
 *
 * Author: Conrad Wilson (w0zzah)
 * Created: 21/12/2026
 * Last Updated: 21/12/2026
 *
 * Notes:
 * Provides errors on dead links instead of just passing w/o fail
 * */

export const SECTION = {
    home: "home",
    quiz: "quiz",
    pricing: "pricing",
    faqs: "faqs",
    contact: "contact",
} as const;

export type SectionId = (typeof SECTION)[keyof typeof SECTION];

/** Links shown in the navbar */
export const navLinks: ReadonlyArray<{ id: SectionId; label: string }> = [
    { id: SECTION.home, label: "Home" },
    { id: SECTION.quiz, label: "Quiz" },
    { id: SECTION.pricing, label: "Pricing" },
    { id: SECTION.faqs, label: "FAQs" },
];