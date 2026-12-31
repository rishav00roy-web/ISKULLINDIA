import Shots from "@/components/Shots";
import Link from "next/link";
import { AgriNote, PageHead, Pics, Section } from "@/components/ui";
import { GALLERY } from "@/lib/gallery";
import { AGRI_SITE, pageMeta } from "@/lib/site";
export const metadata = pageMeta("AGRIKUL", "AGRIKUL, an ISKUL India initiative. Students train in organic and natural farming, livestock farming or fishery farming, and earn towards their education.", "/agri-innovation/");
const PICKS = ["watering-can", "beds-weeding", "bags-carrying"];
const SHOTS = GALLERY.flatMap((g) => g.shots).filter((s) => PICKS.includes(s.file));
export default function Page() {
  return (<>
    <PageHead tone="green" title="Learn agriculture. Earn towards your education." sub="AGRIKUL is an ISKUL India initiative for students at schools, colleges and universities." slot="field-bags">
      <p><a className="btn" href={`${AGRI_SITE}/`}>Visit the AGRIKUL website</a></p>
    </PageHead>
    <Section title="How it works" wide>
      <ol className="stages green">
        <li><h3>Train</h3><p>Join through your institution and learn through hands-on, supervised work.</p></li>
        <li><h3>Get certified</h3><p>Complete the training and pass the assessment.</p></li>
        <li><h3>Grow</h3><p>Start a kitchen garden at home with guidance from trainers.</p></li>
        <li><h3>Earn</h3><p>LIOS buys back the produce, and the money helps pay for your education.</p></li>
      </ol>
      <p><a className="tl" href={`${AGRI_SITE}/kitchen-garden/`}>See all 10 steps on the AGRIKUL website</a></p>
    </Section>
    <Section title="Three programmes" wide>
      <Pics items={[
        { slot: "agri-farm", name: "Organic and Natural Farming", text: "Soil health, compost, natural inputs, and vegetables and fruit grown without chemicals.", href: `${AGRI_SITE}/organic-farming/` },
        { slot: "livestock", name: "Livestock Farming", text: "Housing, feeding and caring for cattle, goats, poultry and ducks.", href: `${AGRI_SITE}/livestock-farming/` },
        { slot: "fish", name: "Fishery Farming", text: "Ponds and tanks, fish feed, water quality and fish health.", href: `${AGRI_SITE}/fish-farming/` },
      ]} />
    </Section>
    <Section title="In the field" wide>
      <Shots items={SHOTS} />
      <p><Link className="tl" href="/gallery/">See the gallery</Link></p>
      <AgriNote />
    </Section>
  </>);
}
