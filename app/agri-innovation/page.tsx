import { PageHead, Section, Cards, Ticks, AgriNote, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("ISKUL Agri Innovation", "ISKUL AGRI INNOVATION: Every School a Learning Farm, Every Student a Future Innovator.", "/agri-innovation/");
export default function Page() {
  return (<>
    <PageHead title="ISKUL AGRI INNOVATION" sub="Every School – A Learning Farm. Every Student – A Future Innovator." />
    <Section title="Integrated agriculture">
      <Split media={<Photo slot="agri-farm" />}>
        <p>Students learn how food is grown, cared for and processed through hands-on, supervised activities at school.</p>
      </Split>
      <Cards items={[["Organic farming","Soil, crops and natural methods."],["Livestock & dairy","Animal care and dairy basics."],["Poultry","Small-scale poultry learning."],["Aquaculture","Fish and water ecosystems."],["Composting & nursery","Turning waste into compost and growing saplings."],["Mushrooms & food processing","Value addition from farm to kitchen."]]} />
    </Section>
    <Section title="Programme for schools and institutions" alt>
      <Ticks items={["Agri clubs","Demonstration farms","Student projects","Farmer-school partnerships","Exhibitions"]} />
      <AgriNote />
    </Section>
    <Section title="Three models">
      <Cards items={[["Starter School Farm","A small kitchen garden and compost corner."],["Integrated Agriculture Learning Farm","Several farm activities in one learning space."],["Smart Agriculture Innovation Campus","Technology-enabled farming and research."]]} />
      <p><Btn href="/smart-agriculture/" tone="green">Smart agriculture</Btn></p>
    </Section>
    <Section title="Roadmap" alt>
      <Split media={<Photo slot="assam" />}>
        <ol className="road"><li><b>Pilot</b> in Assam</li><li><b>Expand</b> to Northeast India</li><li><b>Grow</b> to the rest of India</li></ol>
      </Split>
    </Section>
  </>);
}
