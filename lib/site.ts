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
  | "science-class" | "institution" | "livestock" | "fish" | "agri-farm" | "drone-iot" | "smart-agri" | "partnership" | "field-demo" | "classroom" | "assam" | "skills-lab" | "teacher" | "learning-centre" | "field-bags" | "field-watering" | "field-row" | "field-behind" | "field-trainer";

/** field-* are real photos from AGRIKUL sessions: mixed with the study pictures across the site, as asked by the owner. The others are AI-made study pictures: never describe them as real ISKUL India students or events. `pos` keeps people in frame when a picture is cropped; `card` does the same for the narrow programme cards. */
export const IMAGES: Record<Slot, { alt: string; pos?: string; card?: string }> = {
  "science-class": { alt: "Students and a teacher looking at a young plant around a classroom table", pos: "45% 50%", card: "52% 50%" },
  institution: { alt: "Students walking towards a modern campus building" },
  livestock: { alt: "A farmer showing cattle in a shed to a group of students" },
  fish: { alt: "A guide and students taking notes beside a fish tank" },
  "agri-farm": { alt: "Students watering and planting raised beds with a trainer" },
  "drone-iot": { alt: "A trainer showing students a drone beside vegetable beds" },
  "smart-agri": { alt: "Students with a tablet looking at plants growing in a greenhouse tower" },
  partnership: { alt: "Farmers and project staff talking beside a vegetable field" },
  "field-demo": { alt: "A man showing a group of students how to fill a seedling bag with soil", pos: "40% 50%" },
  classroom: { alt: "Pupils raising their hands as a teacher explains a picture on the board", pos: "50% 50%" },
  assam: { alt: "Students in uniform walking across the yard of a school with hills behind", pos: "45% 60%", card: "38% 60%" },
  "skills-lab": { alt: "Two students building a small robot car while classmates code on laptops in a school skills lab", card: "62% 50%" },
  teacher: { alt: "A smiling teacher standing in front of a whiteboard in her classroom" },
  "learning-centre": { alt: "Adult learners, including older women and men, practising on laptops at a community learning centre" },
  "field-bags": { alt: "Students sitting around a mound of soil, filling black seedling bags", pos: "45% 60%", card: "70% 60%" },
  "field-row": { alt: "Students seated in a long row, listening to a man speak", pos: "40% 45%" },
  "field-behind": { alt: "Students seen from behind, facing a man seated in front of a field", pos: "55% 65%" },
  "field-trainer": { alt: "A man speaking to a row of seated students in an open field", pos: "45% 60%" },
  "field-watering": { alt: "A student with a watering can beside rows of seedling bags", pos: "38% 40%" },
};

/** Contact details. Shown only on the contact page (Rishav, 6 Dec 2026). Email is an alias of the support@iskulindia.org mailbox. */
export const CONTACT = { phone: "+91 91813 30755", tel: "tel:+919181330755", whatsapp: "https://wa.me/919181330755", email: "info@iskulindia.org", address: "Lios Lab Private Limited, Jorhat, Assam, India" };
