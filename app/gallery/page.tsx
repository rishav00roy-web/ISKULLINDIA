import { PageHead, Section, AgriNote } from "@/components/ui";
import Photo from "@/components/Photo";
import Shots from "@/components/Shots";
import { GALLERY } from "@/lib/gallery";
import type { Slot } from "@/lib/site";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Gallery", "Photos of students learning to grow vegetables, and illustrations of ISKUL INDIA classrooms, labs and farms.", "/gallery/");
const SLOTS: Slot[] = ["classroom", "skills-lab", "agri-farm", "smart-agri", "drone-iot", "learning-centre", "teacher", "partnership", "assam"];
export default function Page() {
  return (<>
    <PageHead title="Gallery" sub="Learning in classrooms, labs and farms." />
    {GALLERY.map((g, i) => (
      <Section title={g.title} alt={i % 2 === 1} key={g.title}>
        <Shots items={g.shots} />
        {i === GALLERY.length - 1 && <AgriNote />}
      </Section>
    ))}
    <Section title="Illustrations" alt>
      <div className="grid g3">{SLOTS.map((s) => <Photo key={s} slot={s} />)}</div>
      <p className="small">These are AI-generated illustrations of the learning ISKUL INDIA plans to offer.</p>
    </Section>
  </>);
}
