/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produces a minimal, self-contained server bundle in .next/standalone
  // — ideal for VPS / Docker deploys.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
