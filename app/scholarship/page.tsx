import { Btn, PageHead, Rows, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Scholarships", "Scholarships and affordable learning at ISKUL India.", "/scholarship/");
export default function Page() {
  return (<>
    <PageHead label="Get involved" title="Support for students who need it" sub="Making quality learning affordable for every family." slot="field-behind" />
    <Section title="Kinds of support">
      <Rows items={[
        { name: "Need-based", text: "Support for deserving students whose families need help with costs." },
        { name: "Merit and talent", text: "Recognition for students who do well or show special talent." },
        { name: "Affordable fees", text: "Fee structures that families can manage." },
        { name: "Supported seats", text: "Seats paid for by partners and donors." },
      ]} />
      <p><Btn href="/contact/#student">Ask about scholarships</Btn></p>
    </Section>
  </>);
}
