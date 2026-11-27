import { withContentCollections } from "@content-collections/next";

const isStaticExport =
  process.env.CF_PAGES === "1" || process.env.STATIC_EXPORT === "true";

/** @type {import('next').NextConfig} */
const nextConfig = isStaticExport
  ? {
      reactStrictMode: true,
      output: "export",
      images: {
        unoptimized: true,
      },
    }
  : {
      reactStrictMode: true,
      async headers() {
        return [
          {
            source: "/:path*",
            headers: [
              {
                key: "X-Content-Type-Options",
                value: "nosniff",
              },
              {
                key: "X-Frame-Options",
                value: "DENY",
              },
              {
                key: "Referrer-Policy",
                value: "strict-origin-when-cross-origin",
              },
              {
                key: "Permissions-Policy",
                value: "camera=(), microphone=(), geolocation=()",
              },
            ],
          },
        ];
      },
    };

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
