import { PageHead, Section, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("About Us", "About ISKUL INDIA: who we are and where we are today.", "/about/");
export default function Page() {
  return (<>
    <PageHead title="About Us" sub="Affordable, good-quality education for learners across India." />
    <Section title="Who we are">
      <p>ISKUL INDIA exists to make good-quality education affordable for learners across India. It connects school education, technology, agriculture and entrepreneurship in one place. Our tagline is <b>Learn Today. Innovate Tomorrow. Build India.</b></p>
    </Section>
    <Section title="Where we are today" alt>
      <Split media={<Photo slot="partnership" />}>
        <p>ISKUL INDIA is at an early stage. This website gives information about ISKUL INDIA. Online registration, a learning platform and payments are not available yet. ISKUL INDIA does not claim government recognition, board affiliation or accreditation.</p>
      </Split>
    </Section>
  </>);
}
