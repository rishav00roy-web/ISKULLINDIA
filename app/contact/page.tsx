import { PageHead, Section, Notice } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Contact Us", "Contact ISKUL INDIA about courses, partnerships and teaching.", "/contact/");
export default function Page() {
  return (<>
    <PageHead title="Contact Us" sub="We would love to hear from you." />
    <Section title="Send a message"><ContactForm /></Section>
    <Section title="Interest areas" alt>
      <div className="grid">
        <article className="card" id="student"><h3>Register as a student</h3><p>Tell us the class or course you are interested in.</p></article>
        <article className="card" id="teacher"><h3>Teacher interest</h3><p>Registration does not guarantee employment.</p></article>
        <article className="card" id="partner"><h3>Partner with us</h3><p>Schools and other education institutions, farmers, NGOs and organisations.</p></article>
      </div>
      <Notice title="Students, parents and guardians">Parent or guardian consent is required for every student under 18. Students aged 18 or older give their own consent.</Notice>
      <h3>Contact details</h3><ul><li>Email: to be added</li><li>Phone: to be added</li><li>Address: to be added</li></ul>
    </Section>
  </>);
}
