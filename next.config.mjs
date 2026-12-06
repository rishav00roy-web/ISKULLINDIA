/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static site in ./out
  trailingSlash: true,
  images: { unoptimized: true },
  // Demo sign-ups are saved by the AGRIKUL server (Node.js + MySQL); this static site calls its API.
  env: { NEXT_PUBLIC_DEMO_API: "https://agri.iskulindia.org" },
};
export default nextConfig;
