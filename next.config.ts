import type { NextConfig } from "next";

const appDomain = process.env.NEXT_PUBLIC_APP_DOMAIN || "www.deepmindsoft.tech";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.105",
    "localhost",
    "127.0.0.1",
    appDomain,
    "deepmindsoft.tech",
    `www.${appDomain.replace(/^www\./, "")}`,
  ],
  serverExternalPackages: ["pg"],
};

export default nextConfig;
