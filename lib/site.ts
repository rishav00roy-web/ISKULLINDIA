import type { Metadata } from "next";

export const SITE_URL = "https://www.iskulindia.org";
export const SITE_NAME = "ISKUL India";

/** `group` puts the item under a dropdown (such as "Join as"). `soon` items are greyed out and not links. */
export type NavItem = { href: string; label: string; desc?: string; ready?: string };
/** `href` is the page the menu name itself opens. */
export type NavGroup = { label: string; href: string; items: NavItem[] };

/** The AGRIKUL website. */
export const AGRI_SITE = "https://agri.iskulindia.org";

export const NAV: NavGroup[] = [
  { label: "About", href: "/about/", items: [
    { href: "/about/", label: "About us" },
    { href: "/contact/", label: "Contact us" } ] },
  { label: "Learn", href: "/programmes/", items: [
    { href: "/programmes/", label: "All programmes", desc: "Find the right programme" },
    { href: "/academic-programmes/", label: "Academic programmes", desc: "Pre-primary to higher secondary, plus adult education" },
    { href: "/skill-development/", label: "Skill development", desc: "Computers, AI, coding and life skills" },
    { href: "/learning-centres/", label: "Learning centres", desc: "Community and school-based centres" } ] },
  { label: "AGRIKUL", href: "/agri-innovation/", items: [
    { href: "/agri-innovation/", label: "About AGRIKUL" },
    { href: `${AGRI_SITE}/`, label: "AGRIKUL website" } ] },
  { label: "Get involved", href: "/get-involved/", items: [
    { href: "/get-involved/", label: "Ways to help", desc: "Every way to take part" },
    { href: "/scholarship/", label: "Scholarships", desc: "Scholarships and affordable learning" },
    { href: "/teacher-recruitment/", label: "Teacher recruitment", desc: "Teach with ISKUL India" },
    { href: "/school-partnership/", label: "Institutional partnerships", desc: "For schools, colleges and universities" } ] },
  { label: "Updates", href: "/news-events/", items: [
    { href: "/news-events/", label: "News and activities" },
    { href: "/gallery/", label: "Gallery" } ] },
];

/** The Enrol dropdown, the Enrol group in the menu and the /register/ page. `ready` says what to keep ready. */
export const ENROL: NavItem[] = [
  { href: "/register/education-institute/", label: "Register as an Institution", desc: "For schools, colleges and universities", ready: "a photo of the institution and the local authority certificate." },
  { href: "/register/teacher/", label: "Register as a Teacher", desc: "Teach with ISKUL India", ready: "Aadhaar card, PAN card, your photo and your highest qualification certificate." },
  { href: "/register/student/", label: "Register as a Student", desc: "Apply through your institution", ready: "the student's Aadhaar number, class, and a parent or guardian's name and phone number." },
];

export const ALL_PAGES = ["/", ...NAV.flatMap((g) => g.items.filter((i) => i.href.startsWith("/")).map((i) => i.href)), "/register/", ...ENROL.map((i) => i.href), "/privacy/", "/terms/"];

/** Share image (app/opengraph-image.jpg, copied to /opengraph-image.jpg). Page-level openGraph replaces the file-based one, so every page sets it. */
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "ISKUL India: Learn. Grow. Innovate. Empower India." };

/** Per-page metadata: title, description, canonical, Open Graph and Twitter tags. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_IN", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [OG_IMAGE.url] },
  };
}

export type Slot =
  | "skills-lab" | "teacher" | "partnership" | "learning-centre" | "field-group-soil" | "field-talk" | "field-bags" | "field-greens" | "field-watering" | "field-behind" | "field-row" | "field-briefing";

/** Alt text for each image slot. `field-*` slots are real photos; the rest are illustrations. `pos` keeps people in frame when a photo is cropped; `card` does the same for the narrow programme cards. */
export const IMAGES: Record<Slot, { alt: string; pos?: string; card?: string }> = {
  "skills-lab": { alt: "Two students building a small robot car while classmates code on laptops in a school skills lab", card: "38% 50%" },
  teacher: { alt: "A smiling teacher standing in front of a whiteboard in her classroom" },
  "learning-centre": { alt: "Adult learners, including older women and men, practising on laptops at a community learning centre" },
  partnership: { alt: "Farmers and project staff talking beside a vegetable field with drip irrigation in warm evening light" },
  "field-group-soil": { alt: "Students filling seedling bags together, two of them smiling at the camera", pos: "50% 60%" },
  "field-talk": { alt: "A student standing to speak while classmates listen outdoors", pos: "78% 45%", card: "62% 50%" },
  "field-bags": { alt: "Students sitting around a mound of soil, filling black seedling bags", pos: "45% 60%", card: "70% 60%" },
  "field-greens": { alt: "Students working along a wide bed of leafy greens while adults look on", pos: "60% 55%" },
  "field-watering": { alt: "A student with a watering can beside rows of seedling bags", pos: "38% 40%" },
  "field-behind": { alt: "Students seen from behind, facing a man seated in front of a field", pos: "55% 65%" },
  "field-briefing": { alt: "Adults talking with a group of students at the edge of a field", pos: "50% 70%" },
  "field-row": { alt: "Students seated in a long row, listening to a man speak", pos: "40% 45%" },
};

/** Contact details. Shown only on the contact page (Rishav, 6 Dec 2026). Email is an alias of the support@iskulindia.org mailbox. */
export const CONTACT = { phone: "+91 91813 30755", tel: "tel:+919181330755", whatsapp: "https://wa.me/919181330755", email: "info@iskulindia.org", address: "Lios Lab Private Limited, Jorhat, Assam, India" };
