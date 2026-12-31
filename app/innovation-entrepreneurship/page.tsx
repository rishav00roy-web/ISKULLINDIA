import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/skill-development/" } };
export default function Page() { return <Moved to="/skill-development/" title="Innovation and entrepreneurship" />; }
