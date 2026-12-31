import Link from "next/link";
import { Btn, PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Academic programmes", "School education from pre-primary to higher secondary, following the NEP 2020 approach, plus adult education.", "/academic-programmes/");
const STAGES = [
  ["Foundational", "Pre-primary and Classes 1 to 2", "Play-based, activity-led learning."],
  ["Preparatory", "Classes 3 to 5", "Language, numeracy and curiosity."],
  ["Middle", "Classes 6 to 8", "Subject depth, projects and skills."],
  ["Secondary", "Classes 9 to 12", "Flexibility, careers and practical learning."],
];
export default function Page() {
  return (<>
    <PageHead tone="blue" label="Learn" title="From first letters to Class 12, and beyond" sub="School support for every stage, and education for adults." slot="field-talk" />
    <Section title="School education" wide>
      <ol className="stages">{STAGES.map(([t, c, d]) => <li key={t}><h3>{t}</h3><p><b>{c}</b></p><p>{d}</p></li>)}</ol>
      <p className="small">Our programmes follow the approach of NEP 2020. This is not a claim of board affiliation or recognition.</p>
    </Section>
    <Section title="Adult education" id="adult">
      <Rows items={[
        { name: "Literacy", text: "Basic reading, writing and numeracy." },
        { name: "Digital literacy", text: "Using phones, computers and the internet safely." },
        { name: "Professional education", text: "Short, career-focused programmes." },
        { name: "Continuing education", text: "Lifelong learning for working adults." },
      ]} />
    </Section>
    <Section title="Start learning">
      <p className="links"><Btn href="/register/student/">Enrol as a student</Btn><Link className="tl" href="/scholarship/">Scholarships</Link></p>
    </Section>
  </>);
}
