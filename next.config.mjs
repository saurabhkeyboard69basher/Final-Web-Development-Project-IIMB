const isGhPages = process.env.GITHUB_PAGES === "true";
const repoPrefix = isGhPages ? "/Final-Web-Development-Project-IIMB" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: isGhPages ? "export" : undefined,
  basePath: repoPrefix || undefined,
  assetPrefix: repoPrefix || undefined,
  trailingSlash: isGhPages ? true : undefined,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: repoPrefix,
  },
};

export default nextConfig;
