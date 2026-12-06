import type { Metadata } from "next";
import Moved from "@/components/Moved";
export const metadata: Metadata = { title: "Page moved", robots: { index: false }, alternates: { canonical: "/agri-innovation/" } };
export default function Page() { return <Moved to="/agri-innovation/" title="AGRIKUL" />; }
