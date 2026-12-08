import type { Metadata } from "next";

export const SITE_URL = "https://www.iskulindia.org";
export const SITE_NAME = "ISKUL INDIA";

/** `group` puts the item under a dropdown (such as "Join as"). `soon` items are greyed out and not links. */
export type NavItem = { href: string; label: string; soon?: boolean; group?: string; desc?: string };
export type NavGroup = { label: string; items: NavItem[] };

/** The AGRIKUL website (assumed subdomain). */
export const AGRI_SITE = "https://agri.iskulindia.org";

export const NAV: NavGroup[] = [
  { label: "About", items: [
    { href: "/about/", label: "About Us" },
    { href: "/vision-mission/", label: "Vision & Mission" },
    { href: "/contact/", label: "Contact Us" } ] },
  { label: "Learn", items: [
    { href: "/academic-programmes/", label: "Academic Programmes", desc: "Pre-primary to higher secondary, plus adult education" },
    { href: "/skill-development/", label: "Skill Development", desc: "Computers, AI, coding and life skills" },
    { href: "/courses/", label: "Courses", desc: "Planned school, skills and farming courses" },
    { href: "/scholarship/", label: "Scholarship Programme", desc: "Scholarships and affordable learning" },
    { href: "/learning-centres/", label: "Learning Centres", desc: "Planned community and school locations" } ] },
  { label: "AGRIKUL", items: [
    { href: "/agri-innovation/", label: "About AGRIKUL" },
    { href: "https://agri.iskulindia.org/", label: "AGRIKUL Website" } ] },
  { label: "Get Involved", items: [
    { href: "/teacher-recruitment/", label: "Teacher Recruitment", desc: "Teach with ISKUL INDIA" },
    { href: "/school-partnership/", label: "Institution Partnership", desc: "For schools, colleges and universities" },
    { href: "/innovation-entrepreneurship/", label: "Innovation & Entrepreneurship", desc: "Ideas, projects and enterprise skills" } ] },
  { label: "Updates", items: [
    { href: "/projects-activities/", label: "Projects & Activities" },
    { href: "/news-events/", label: "News & Events" },
    { href: "/gallery/", label: "Gallery" } ] },
];

/** The Enrol list: register as an institution, a teacher or a student, or "Join as" an investor, trainer or farmer (coming soon, in a dropdown). */
export const ENROL: NavItem[] = [
  { href: "/register/education-institute/", label: "Register as an Institution", desc: "For schools, colleges and universities" },
  { href: "/register/teacher/", label: "Register as a Teacher", desc: "Teach with ISKUL INDIA" },
  { href: "/register/student/", label: "Register as a Student", desc: "Apply through your institution" },
  { href: "/join/investor", label: "Investor", soon: true, group: "Join as" },
  { href: "/join/trainer", label: "Trainer", soon: true, group: "Join as" },
  { href: "/join/farmer", label: "Farmer", soon: true, group: "Join as" },
];

export const ALL_PAGES = ["/", ...NAV.flatMap((g) => g.items.filter((i) => i.href.startsWith("/")).map((i) => i.href)), "/privacy/", "/register/student/", "/register/education-institute/", "/register/teacher/"];

/** Share image (app/opengraph-image.jpg, copied to /opengraph-image.jpg). Page-level openGraph replaces the file-based one, so every page sets it. */
const OG_IMAGE = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "ISKUL INDIA: Learn. Grow. Innovate. Empower India." };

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
  | "hero" | "classroom" | "skills-lab" | "agri-farm" | "smart-agri"
  | "drone-iot" | "teacher" | "partnership" | "learning-centre" | "assam";

/** Alt text for each image slot. All ten slots now use real photos. */
export const IMAGES: Record<Slot, { alt: string; placeholder?: boolean }> = {
  hero: { alt: "Primary school children in navy uniforms raising their hands as a teacher leads a lesson in a bright classroom" },
  classroom: { alt: "Primary school children in navy uniforms raising their hands as a teacher leads a lesson in a bright classroom" },
  "skills-lab": { alt: "Two students building a small robot car while classmates code on laptops in a school skills lab" },
  "agri-farm": { alt: "Students and a supervising teacher watering raised vegetable beds on a school learning farm" },
  "smart-agri": { alt: "A teacher and two students checking a tablet beside a vertical hydroponic rack of leafy greens" },
  "drone-iot": { alt: "A teacher showing a small drone to students with tablets beside a school vegetable plot" },
  teacher: { alt: "A smiling teacher standing in front of a whiteboard in her classroom" },
  "learning-centre": { alt: "Adult learners, including older women and men, practising on laptops at a community learning centre" },
  partnership: { alt: "Farmers and project staff talking beside a vegetable field with drip irrigation in warm evening light" },
  assam: { alt: "Students in school uniform walking across a school courtyard in morning mist, with green hills behind" },
};

/** Contact details. Shown only on the contact page (Rishav, 6 Dec 2026). Email is an alias of the support@iskulindia.org mailbox. */
export const CONTACT = { phone: "+91 91813 30755", tel: "tel:+919181330755", whatsapp: "https://wa.me/919181330755", email: "info@iskulindia.org", address: "Lios Lab Private Limited, Jorhat, Assam, India" };
