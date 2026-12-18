export const AI_DISCOVERY_HINT =
    "Without JavaScript, read the HTML text of this page, /llms.txt, or the plain-text full guide at /LLM.txt.";

export const AI_DISCOVERY_GUIDES = [
    { path: "/llms.txt", name: "Site navigation guide", type: "text/plain" },
    { path: "/LLM.txt", name: "Detailed guide for AI readers", type: "text/plain" },
];

export const AGENT_DISCOVERY_LINKS = [
    { href: "/llms.txt", rel: "help", type: "text/plain" },
    { href: "/.well-known/api-catalog", rel: "api-catalog", type: "application/linkset+json" },
    { href: "/.well-known/openapi.json", rel: "service-desc", type: "application/json" },
];