import { AgriNote, Btn, PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Institutional partnerships", "Partner your school, college or university with ISKUL India for programmes and AGRIKUL training.", "/school-partnership/");
export default function Page() {
  return (<>
    <PageHead label="Get involved" title="Bring ISKUL India to your institution" sub="For schools, colleges and universities." slot="field-row" />
    <Section title="What you get">
      <Rows items={[
        { name: "Academic and skill programmes", text: "School support, digital skills and life skills for your students." },
        { name: "AGRIKUL training", text: "Hands-on agricultural training with a certificate." },
        { name: "Teacher training", text: "Support for your own teaching staff." },
        { name: "Exhibitions and projects", text: "Student projects, shown to families and the community." },
      ]} />
      <AgriNote />
    </Section>
    <Section title="How it starts" wide>
      <ol className="stages three">
        <li><h3>Register</h3><p>Tell us about your institution.</p></li>
        <li><h3>Talk</h3><p>We contact you to plan what fits.</p></li>
        <li><h3>Sign</h3><p>Both sides sign an agreement that sets out the terms.</p></li>
      </ol>
      <p><Btn href="/register/education-institute/">Register your institution</Btn></p>
    </Section>
  </>);
}
