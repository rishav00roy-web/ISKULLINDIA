import { PageHead, Section, Cards, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Academic Programmes", "School education from pre-primary to higher secondary aligned with NEP 2020, plus adult education.", "/academic-programmes/");
export default function Page() {
  return (<>
    <PageHead title="Academic Programmes" sub="School and adult education designed around NEP 2020." />
    <Section title="School education">
      <Split media={<Photo slot="field-talk" />}>
        <p>Pre-primary to higher secondary, aligned with the vision of NEP 2020 and its <b>5+3+3+4</b> structure.</p>
        <p className="small">Alignment with NEP 2020 describes our curriculum approach. It is not a claim of board affiliation or recognition.</p>
      </Split>
      <Cards items={[["Foundational (5)","Pre-primary and Classes 1–2: play-based, activity-led learning."],["Preparatory (3)","Classes 3–5: language, numeracy and curiosity."],["Middle (3)","Classes 6–8: subject depth, projects and skills."],["Secondary (4)","Classes 9–12: flexibility, careers and practical learning."]]} />
    </Section>
    <Section title="Adult education" alt>
      <Cards items={[["Literacy","Basic reading, writing and numeracy."],["Digital literacy","Using phones, computers and the internet safely."],["Professional education","Short, career-focused programmes."],["Continuing education","Lifelong learning for working adults."]]} />
    </Section>
    <Section title="Next step"><Btn href="/courses/">See courses</Btn><Btn href="/scholarship/" tone="dark">Scholarships</Btn></Section>
  </>);
}
