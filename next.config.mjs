/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/klinics-" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/klinics-/" : "",
  trailingSlash: true,
};

export default nextConfig;
