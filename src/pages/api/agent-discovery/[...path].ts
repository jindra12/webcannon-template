/* eslint-disable import/no-default-export */
import type { NextApiRequest, NextApiResponse } from "next";

import { buildSiteUrl } from "../../../siteUrl";

type DiscoveryManifest = Record<string, unknown>;

const buildRobotsTxt = () => ["User-agent: *", "Allow: /", `Sitemap: ${buildSiteUrl("/sitemap.xml")}`].join("\n");

const buildOpenApiJson = (): DiscoveryManifest => ({
    openapi: "3.1.0",
    info: {
        description: "HTML-first public surface. Every in-app path renders the same single-page application shell.",
        title: "Jan Jindráček Site API",
        version: "1.0.0",
    },
    paths: {
        "/": {
            get: {
                responses: {
                    "200": {
                        content: { "text/html": {}, "text/markdown": {} },
                        description: "Application shell with SSR content.",
                    },
                },
                summary: "Readable HTML/markdown of any page",
            },
        },
    },
});

const buildApiCatalog = (): DiscoveryManifest => ({
    links: [
        { anchor: buildSiteUrl("/"), href: buildSiteUrl("/"), rel: "service-root", types: ["text/html"] },
        {
            anchor: buildSiteUrl("/openapi.json"),
            href: buildSiteUrl("/openapi.json"),
            rel: "service-desc",
            types: ["application/json"],
        },
        { anchor: buildSiteUrl("/llms.txt"), href: buildSiteUrl("/llms.txt"), rel: "help", types: ["text/plain"] },
    ],
});

const buildAiCatalog = (): DiscoveryManifest => ({
    name: "jan-jindracek",
    description:
        "Jan Jindráček, senior frontend and full-stack developer in Prague, with a private AI engineering rig. Read the plain-text guide at /LLM.txt.",
    endpoints: [buildSiteUrl("/"), buildSiteUrl("/openapi.json"), buildSiteUrl("/llms.txt")],
});

const AUTH_TXT = "This site exposes only anonymous public reads. No authentication is required.\n";

const handler = (request: NextApiRequest, response: NextApiResponse) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
        response.setHeader("Allow", "GET, HEAD");
        response.status(405).json({ error: "Use GET to read discovery manifests." });
        return;
    }

    const segments = Array.isArray(request.query.path) ? (request.query.path as string[]) : [];
    const key = segments.join("/");

    let body: string;
    let contentType: string;

    switch (key) {
        case "robots.txt":
            body = buildRobotsTxt();
            contentType = "text/plain; charset=utf-8";
            break;
        case "auth.txt":
        case "auth.md":
            body = AUTH_TXT;
            contentType = "text/plain; charset=utf-8";
            break;
        case "openapi.json":
            body = JSON.stringify(buildOpenApiJson(), null, 4);
            contentType = "application/json; charset=utf-8";
            break;
        case "api-catalog":
            body = JSON.stringify(buildApiCatalog(), null, 4);
            contentType = "application/linkset+json; charset=utf-8";
            break;
        case "ai-catalog.json":
        case "ard.json":
            body = JSON.stringify(buildAiCatalog(), null, 4);
            contentType = "application/json; charset=utf-8";
            break;
        default:
            response.status(404).json({ error: `Unknown discovery document: /${key}` });
            return;
    }

    response.setHeader("Content-Type", contentType);
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Cache-Control", "public, max-age=3600");
    response.status(200).send(request.method === "HEAD" ? "" : body);
};

export default handler;
