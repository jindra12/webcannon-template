const { loadEnvConfig } = require("@next/env");

loadEnvConfig(process.cwd());

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // antd ships ESM-only rc-* internals; let Next compile all of them for the Node runtime too.
    transpilePackages: [
        "antd",
        "@ant-design/icons",
        "@ant-design/icons-svg",
        ...Object.keys(require("antd/package.json").dependencies || {}).filter((dep) => dep.startsWith("rc-")),
    ],
    env: Object.fromEntries(Object.entries(process.env).filter(([key]) => key.startsWith("REACT_APP_"))),
    async rewrites() {
        return [
            // Agent discovery surfaces. Order matters: specific paths first, SPA catch-all last.
            { source: "/LLM.txt", destination: "/api/guide" },
            { source: "/llms.txt", destination: "/api/guide" },
            { source: "/robots.txt", destination: "/api/agent-discovery/robots.txt" },
            { source: "/openapi.json", destination: "/api/agent-discovery/openapi.json" },
            { source: "/.well-known/:path*", destination: "/api/agent-discovery/:path*" },
            // Serve the Next shell for every unmatched in-app path so React Router owns /about and friends.
            { source: "/((?!api/|_next/|favicon\\.ico|manifest\\.json|preview-image\\.png|.*\\.[a-zA-Z0-9]{2,5}$).*)", destination: "/" },
        ];
    },
    webpack(config) {
        config.module.rules.push({
            test: /\.md$/i,
            type: "asset/source",
        });

        return config;
    },
};

module.exports = nextConfig;