import { PageHead, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("News & Events", "News and events from ISKUL INDIA.", "/news-events/");
export default function Page() {
  return (<>
    <PageHead title="News & Events" sub="Latest updates and upcoming events." />
    <Section title="Latest">
      <div className="grid">
        <article className="card"><p className="small">Placeholder, date to be added</p><h3>Website preview launched</h3><p>The ISKUL INDIA information website is in preview.</p></article>
        <article className="card"><p className="small">Placeholder, date to be added</p><h3>Assam pilot planning</h3><p>Planning for the first learning farm pilot is under way.</p></article>
      </div>
    </Section>
  </>);
}
