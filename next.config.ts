import type { NextConfig } from "next";

const appDomain = process.env.NEXT_PUBLIC_APP_DOMAIN || "deepmindsoft.tech";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.105",
    "localhost",
    "127.0.0.1",
    appDomain,
    `www.${appDomain}`,
  ],
  serverExternalPackages: ["pg"],
};

export default nextConfig;
