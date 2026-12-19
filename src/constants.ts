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

export const PERSON_NAME = "Jan Jindráček";
export const PERSON_JOB_TITLE = "Senior Frontend & Full-stack Developer";
export const HERO_TAGLINE = "Senior Frontend & Full-stack Developer · Prague · works with his private AI rig";

export const CONTACT_EMAIL = "jindra12.underdark@gmail.com";
export const CONTACT_PHONE_TEL = "+420724163293";
export const CONTACT_PHONE_DISPLAY = "+420 724 163 293";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jan-jindr%C3%A1%C4%8Dek-0617b9224/";
export const GITHUB_URL = "https://github.com/jindra12";
export const NPM_URL = "https://www.npmjs.com/~jindra12";

export const BUILD_NOTE_REPO_URL = "https://github.com/jindra12/webcannon-template";
export const BUILD_NOTE_BRANCH_URL = "https://github.com/jindra12/webcannon-template/tree/rel/jan-jindracek";

export const THEME_STORAGE_KEY = "jan-jindracek-theme";

export type ExperienceRow = {
    period: string;
    role: string;
    organisation: string;
    notes: string;
};

export const EXPERIENCE: ExperienceRow[] = [
    {
        period: "Dec 2022 – present",
        role: "Senior Frontend Developer",
        organisation: "VZP ČR",
        notes: "TypeScript, React.js; MojeVZP, VZPPoint",
    },
    {
        period: "Jun 2018 – Dec 2022",
        role: "Full-stack Developer",
        organisation: "VZP ČR",
        notes: "Redux.js, frontend and backend",
    },
    {
        period: "Oct 2024 – Oct 2025",
        role: "Software Engineer (contract)",
        organisation: "Liberland",
        notes: "PolkadotJS, Ant Design, React, Ethereum, Thirdweb; blockchain.liberland.org, NSwap",
    },
    {
        period: "2023",
        role: "IT contractor",
        organisation: "Czech Pirate Party technical team",
        notes: "Django backend and frontend; majak.pirati.cz (AO/New OVK system)",
    },
    {
        period: "Since 17 Aug 2015",
        role: "Independent software developer",
        organisation: "OSVČ (sole trader)",
        notes: "Business registration since 17 August 2015",
    },
];

export type EducationRow = {
    year: string;
    degree: string;
    thesis: string;
};

export const EDUCATION: EducationRow[] = [
    {
        year: "2021",
        degree: "Ing., ČVUT FIT (CTU Prague, Faculty of Information Technology)",
        thesis: "Usability improvements to JavaScript/ECMAScript (JonScript)",
    },
    { year: "2019", degree: "Bc., ČVUT FIT", thesis: "Pattern matching in C11" },
];
