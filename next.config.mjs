/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve /public images as they are: Vercel image optimisation is a paid allowance on the Hobby plan
  // and answers 402 once it is used up, which leaves every next/image blank.
  images: { unoptimized: true },
  reactStrictMode: true,
  // Lets a separate verification build (NEXT_DIST_DIR=.next-verify) run without touching the dev server's .next
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Camera and location off; the microphone only for this site and the SuperMIA voice widget (an iframe from
  // alpha.supermia.ai). `self` must be listed as well: a page can only delegate a feature to an iframe it holds itself.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self "https://alpha.supermia.ai"), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
