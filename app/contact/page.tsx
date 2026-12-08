import { PageHead, Section, Notice } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { pageMeta, CONTACT } from "@/lib/site";
export const metadata = pageMeta("Contact Us", "Contact ISKUL INDIA about courses, partnerships and teaching.", "/contact/");
export default function Page() {
  return (<>
    <PageHead title="Contact Us" sub="We would love to hear from you." />
    <Section title="Send a message">
      {/* Anchors for links such as /contact/#partner: they land on the form, which preselects the matching option. */}
      <span id="student" /><span id="teacher" /><span id="partner" />
      <ContactForm />
    </Section>
    <Section title="Interest areas" alt>
      <div className="grid">
        <article className="card"><h3>Register as a Student</h3><p>Tell us the class or course you are interested in.</p></article>
        <article className="card"><h3>Teacher interest</h3><p>Share the subjects you teach and your experience.</p></article>
        <article className="card"><h3>Partner with us</h3><p>Schools, colleges, universities, farmers, NGOs and organisations.</p></article>
      </div>
      <Notice title="Students, parents and guardians">Parent or guardian consent is required for every student under 18. Students aged 18 or older give their own consent.</Notice>
      <h3>Contact details</h3><ul><li>Email: {CONTACT.email ? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> : "to be added"}</li><li>WhatsApp: <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">{CONTACT.phone}</a></li><li>Call: <a href={CONTACT.tel}>{CONTACT.phone}</a></li><li>Address: {CONTACT.address}</li></ul>
    </Section>
  </>);
}
