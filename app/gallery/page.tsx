import { PageHead, Section } from "@/components/ui";
import Photo from "@/components/Photo";
import type { Slot } from "@/lib/site";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Gallery", "Photo gallery of ISKUL INDIA students, classrooms, labs and farms.", "/gallery/");
const SLOTS: Slot[] = ["classroom", "skills-lab", "agri-farm", "smart-agri", "drone-iot", "learning-centre", "teacher", "partnership", "assam"];
export default function Page() {
  return (<>
    <PageHead title="Gallery" sub="Illustrations of the learning we plan to offer in classrooms, labs and farms." />
    <Section title="Gallery">
      <div className="grid g3">{SLOTS.map((s) => <Photo key={s} slot={s} />)}</div>
      <p className="small">These are AI-generated illustrations of the learning ISKUL INDIA plans to offer.</p>
    </Section>
  </>);
}
