/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/site/index.html" },
        { source: "/about", destination: "/site/about.html" },
        { source: "/books", destination: "/site/books.html" },
        { source: "/events", destination: "/site/events.html" },
        { source: "/contact", destination: "/site/contact.html" },
        { source: "/assets/:path*", destination: "/site/assets/:path*" },
        { source: "/site", destination: "/site/index.html" },
        { source: "/site/:page(about|books|events|contact)", destination: "/site/:page.html" },
        { source: "/site/books/:slug", destination: "/site/books/:slug.html" },
        { source: "/site/events/:slug", destination: "/site/events/:slug.html" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
}

export default nextConfig
