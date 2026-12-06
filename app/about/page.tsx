import { PageHead, Section, Notice, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("About Us", "About ISKUL INDIA: ownership, partners and structure.", "/about/");
export default function Page() {
  return (<>
    <PageHead title="About Us" sub="A national learning ecosystem built by LIOS LAB PRIVATE LIMITED and its partners." />
    <Section title="Who we are">
      <p>ISKUL INDIA connects education, technology, agriculture and entrepreneurship in one learning ecosystem. Our tagline is <b>Learn Today. Innovate Tomorrow. Build India.</b></p>
    </Section>
    <Section title="Ownership and partner structure" alt>
      <div className="grid">
        <article className="card feat"><h3>LIOS LAB PRIVATE LIMITED</h3><p>Platform owner and lead technology and management partner. It owns and manages ISKUL INDIA.</p></article>
        <article className="card"><h3>Gousamuh Gramaya Foundation</h3><p>Joint-venture partner.</p></article>
        <article className="card"><h3>Lios Agrotech Private Limited</h3><p>Joint-venture partner.</p></article>
        <article className="card"><h3>Gramya Sarvodaya Foundation</h3><p>Joint-venture partner.</p></article>
      </div>
      <Notice title="Please note">Final ownership, intellectual property and partner roles follow the signed joint-venture agreements.</Notice>
    </Section>
    <Section title="Where we are today">
      <Split media={<Photo slot="partnership" />}>
        <p>ISKUL INDIA is at an early stage. This website gives information about ISKUL INDIA. Online registration, a learning platform and payments are not available yet. ISKUL INDIA does not claim government recognition, board affiliation or accreditation.</p>
      </Split>
    </Section>
  </>);
}
