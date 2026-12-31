import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/about/" } };
export default function Page() { return <Moved to="/about/" title="Vision and mission" />; }
