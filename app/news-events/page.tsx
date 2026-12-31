import Link from "next/link";
import Photo from "@/components/Photo";
import { PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("News and activities", "News, events and regular activities from ISKUL India.", "/news-events/");
export default function Page() {
  return (<>
    <PageHead label="Updates" title="What is happening at ISKUL India" />
    <Section title="Latest">
      <article className="post">
        <Photo slot="field-watering" />
        <div>
          <p className="label">December 2026</p>
          <h3>Students learn by growing</h3>
          <p>In field sessions this month, students filled seedling bags, set them out in rows, watered them and worked in the vegetable beds.</p>
          <p><Link className="tl" href="/gallery/">See the photos</Link></p>
        </div>
      </article>
    </Section>
    <Section title="Regular activities">
      <Rows items={[
        { name: "Agri club", text: "Agriculture activities at school." },
        { name: "Coding club", text: "Building simple apps and robots." },
        { name: "Exhibition", text: "A showcase of student work." },
        { name: "Farmer visits", text: "Farmers share their knowledge with students." },
      ]} />
    </Section>
  </>);
}
