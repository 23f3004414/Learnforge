import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
            },
        ],
    },
    webpack: (config) => {
        config.experiments = { ...config.experiments, asyncWebAssembly: true };
        return config;
    },
};

export default nextConfig;
