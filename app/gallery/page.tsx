import Shots from "@/components/Shots";
import { AgriNote, PageHead, Section } from "@/components/ui";
import { GALLERY } from "@/lib/gallery";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Gallery", "Photos of students learning to grow vegetables with ISKUL India.", "/gallery/");
export default function Page() {
  return (<>
    <PageHead label="Updates" title="Learning in the field" sub="Real photos from student field sessions." />
    {GALLERY.map((g) => <Section title={g.title} key={g.title} wide><Shots items={g.shots} /></Section>)}
    <div className="wrap endnote"><AgriNote /></div>
  </>);
}
