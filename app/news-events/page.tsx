import Link from "next/link";
import { PageHead, Section } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("News & Events", "News and events from ISKUL INDIA.", "/news-events/");
export default function Page() {
  return (<>
    <PageHead title="News & Events" sub="Latest updates and upcoming events." />
    <Section title="Latest">
      <p>News and events will be posted here as they happen. To hear about them early, use the <Link href="/contact/">Contact page</Link>.</p>
    </Section>
  </>);
}
