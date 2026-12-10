import createMDX from "@next/mdx"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // /docs has no page of its own.
  async redirects() {
    return [
      { source: "/docs", destination: "/docs/introduction", permanent: false },
    ]
  },
}

// Plugins are passed by name so Turbopack can load them.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug"],
  },
})

export default withMDX(nextConfig)
