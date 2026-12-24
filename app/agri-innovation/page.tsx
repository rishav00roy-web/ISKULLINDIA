import { PageHead, Section, Cards, AgriNote, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta, AGRI_SITE } from "@/lib/site";
export const metadata = pageMeta("AGRIKUL", "AGRIKUL · An ISKUL INDIA Initiative. Students train in organic and natural farming, livestock farming or fishery farming, and earn while they learn.", "/agri-innovation/");
export default function Page() {
  return (<>
    <PageHead title="AGRIKUL" sub="An ISKUL INDIA Initiative. Learn. Cultivate. Innovate. Prosper." />
    <Section title="Earn while you learn">
      <Split media={<Photo slot="field-bags" />}>
        <p>Students at schools, colleges and universities train in agriculture through hands-on, supervised work. After training, they can grow produce in a kitchen garden at home. LIOS buys back the produce and sells it on the market. The money helps them pay for their own education.</p>
        <p><a className="btn green" href={AGRI_SITE}>Visit the AGRIKUL website</a></p>
      </Split>
    </Section>
    <Section title="Three programmes" alt>
      <Cards items={[["Organic and natural farming","Soil health, compost, natural inputs, and vegetables and fruit grown without chemicals."],["Livestock farming","Housing, feeding and caring for cattle, goats, poultry and ducks."],["Fishery farming","Ponds and tanks, fish feed, water quality and fish health."]]} />
      <AgriNote />
    </Section>
    <Section title="Why it matters">
      <Cards items={[["Earn while you learn","Students earn from what they grow and pay for their own education."],["Healthier food","Families eat fresh food grown without chemical fertilisers or pesticides."],["Better for nature","Organic methods help protect soil and biodiversity. Growing food at home without chemical fertilisers can also lower its carbon footprint."]]} />
    </Section>
    <Section title="Roadmap" alt>
      <Split media={<Photo slot="field-row" />}>
        <ol className="road"><li><b>Pilot</b> in Assam</li><li><b>Expand</b> to Northeast India</li><li><b>Grow</b> to the rest of India</li></ol>
      </Split>
    </Section>
  </>);
}
