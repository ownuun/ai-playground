/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@ai-playground/ui", "@ai-playground/types"],
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
