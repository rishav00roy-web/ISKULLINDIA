import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/news-events/" } };
export default function Page() { return <Moved to="/news-events/" title="Projects and activities" />; }
