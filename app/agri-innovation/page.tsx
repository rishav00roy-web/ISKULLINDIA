import { PageHead, Section, Cards, Ticks, AgriNote, Btn, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("AGRIKUL", "AGRIKUL · An ISKUL INDIA Initiative. Learn. Cultivate. Innovate. Prosper.", "/agri-innovation/");
export default function Page() {
  return (<>
    <PageHead title="AGRIKUL" sub="An ISKUL INDIA Initiative. Learn. Cultivate. Innovate. Prosper." />
    <Section title="Integrated agriculture">
      <Split media={<Photo slot="agri-farm" />}>
        <p>Students learn how food is grown, cared for and processed through hands-on, supervised activities at school.</p>
      </Split>
      <Cards items={[["Organic farming","Soil, crops and natural methods."],["Livestock","Animal care, milk and dairy basics."],["Poultry","Raising poultry on a small scale."],["Aquaculture","Fish and water ecosystems."],["Composting & nursery","Turning waste into compost and growing saplings."],["Mushrooms & food processing","Adding value from farm to kitchen."]]} />
    </Section>
    <Section title="Programme for schools and other education institutions" alt>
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
