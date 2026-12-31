import ContactForm from "@/components/ContactForm";
import { PageHead, Section } from "@/components/ui";
import { CONTACT, pageMeta } from "@/lib/site";
export const metadata = pageMeta("Contact us", "Contact ISKUL India about programmes, partnerships and teaching.", "/contact/");
export default function Page() {
  return (<>
    <PageHead label="About" title="Talk to us" sub="Ask about programmes, scholarships, teaching or partnerships." />
    <Section title="Contact details">
      <ul className="contacts">
        <li><a href={CONTACT.tel}><span>Call</span>{CONTACT.phone}</a></li>
        <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>{CONTACT.phone}</a></li>
        <li><a href={`mailto:${CONTACT.email}`}><span>Email</span>{CONTACT.email}</a></li>
        <li><p><span>Address</span>{CONTACT.address}</p></li>
      </ul>
    </Section>
    <Section title="Send a message">
      {/* Anchors for links such as /contact/#partner: they land on the form, which preselects the matching option. */}
      <span id="student" /><span id="teacher" /><span id="partner" />
      <ContactForm />
    </Section>
  </>);
}
