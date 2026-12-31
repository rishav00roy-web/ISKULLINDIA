import Link from "next/link";
import { PageHead, Section, Notice } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", "How ISKUL India handles personal information from students, parents, guardians, teachers and partners.", "/privacy/");

export default function Page() {
  return (<>
    <PageHead title="Privacy Policy" sub="How we handle the information you give us." />
    <Section title="Before you read">
      <Notice title="Draft">This is a draft policy. It will be reviewed by a lawyer, and the final version will be published on this page.</Notice>
      <p>ISKUL India is an initiative of LIOS J.V. with Gousamuh Gramaya Foundation, Lios Agrotech Private Limited and Gramya Sarvodaya Foundation. This policy explains what information we ask for, why we ask for it and how we look after it. We aim to follow India&apos;s Digital Personal Data Protection Act, 2023.</p>
    </Section>
    <Section title="What we collect">
      <ul>
        <li><b>Contact form:</b> your name, email address, who you are (student, parent, teacher, institution or partner) and your message.</li>
        <li><b>Student and institution registration:</b> the answers and files you give on the form, which may include a student&apos;s class, institution, parent or guardian details and identity documents. Only the last 4 digits of a student&apos;s Aadhaar number are kept. The answers and files are stored in encrypted form.</li>
        <li><b>Teacher registration:</b> your name, mobile and WhatsApp numbers, email, qualification, experience, subjects, district and state; your Aadhaar number, PAN, photo, Aadhaar and PAN card images and qualification certificate. Identity numbers, phone numbers and documents are encrypted and kept in a separate secure store that only authorised staff can open. They are used only to verify who you are.</li>
      </ul>
    </Section>
    <Section title="Why we need it">
      <ul>
        <li>To answer your questions.</li>
        <li>To enrol students, run courses and issue certificates.</li>
        <li>To work with teachers, schools, colleges, universities and partners.</li>
      </ul>
      <p>We do not sell personal information, and we do not use it for advertising.</p>
    </Section>
    <Section title="Children and consent">
      <p>For every student under 18, a parent or guardian must give consent before the student takes part, and can withdraw that consent at any time. Students aged 18 or older give their own consent.</p>
    </Section>
    <Section title="Who can see it">
      <ul>
        <li>The ISKUL India team at LIOS LAB PRIVATE LIMITED, and only the people who need it for their work.</li>
        <li>A student&apos;s own school, college or university, for programme records.</li>
        <li>Service providers that help us run the website, such as hosting.</li>
        <li>Government authorities, only when the law requires it.</li>
      </ul>
    </Section>
    <Section title="How long we keep it">
      <p>We will keep personal information only as long as we need it or the law requires, and then delete it. Exact periods will be added here.</p>
    </Section>
    <Section title="Your rights">
      <p>You can ask to see the information we hold about you, correct it, or have it deleted. A parent or guardian can do this for a student under 18. You can also withdraw consent at any time.</p>
    </Section>
    <Section title="Contact">
      <p>For privacy questions or requests, use the details on our <Link href="/contact/">contact page</Link>.</p>
      <p className="small">Last updated: 31 December 2026 (draft).</p>
    </Section>
  </>);
}
