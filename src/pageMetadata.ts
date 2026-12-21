import type { IndexPageProps } from "./pages/index";

const SITE_TITLE = "Jan Jindráček · Senior Frontend & Full-stack Developer";
const SITE_DESCRIPTION =
    "Jan Jindráček: senior frontend and full-stack developer in Prague (TypeScript, React, Django). Ships with a private AI engineering rig, so you hire a force multiplier.";

type AnnouncementMeta = { title: string; content: string } | null;

export const buildIndexMetadata = (requestPath: string, maybeAnnouncement?: AnnouncementMeta): IndexPageProps => {
    const announcement = maybeAnnouncement ?? null;
    if (requestPath === "/" && announcement) {
        return {
            canonicalPath: "/",
            description: `${announcement.title}: ${announcement.content.replace(/[#*`\n]+/g, " ").trim().slice(0, 200)}`,
            title: `${announcement.title} · Jan Jindráček`,
        };
    }
    if (requestPath.startsWith("/articles")) {
        return {
            canonicalPath: requestPath,
            description: "Articles by Jan Jindráček: notes on frontend engineering, AI tooling and the private rig behind this site.",
            title: requestPath === "/articles" ? "Articles · Jan Jindráček" : "Article · Jan Jindráček",
        };
    }
    return {
        canonicalPath: requestPath === "/" ? "/" : requestPath,
        description: SITE_DESCRIPTION,
        title: SITE_TITLE,
    };
};
