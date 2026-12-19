import type { IndexPageProps } from "./pages/index";

const SITE_TITLE = "Jan Jindráček — Senior Frontend & Full-stack Developer";
const SITE_DESCRIPTION =
    "Jan Jindráček: senior frontend and full-stack developer in Prague (TypeScript, React, Django). Ships with a private AI engineering rig, so you hire a force multiplier.";

export const buildIndexMetadata = (requestPath: string): IndexPageProps => {
    return {
        canonicalPath: requestPath === "/" ? "/" : requestPath,
        description: SITE_DESCRIPTION,
        title: SITE_TITLE,
    };
};
