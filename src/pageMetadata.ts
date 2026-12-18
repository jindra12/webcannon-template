import type { IndexPageProps } from "./pages/index";

const SITE_TITLE = "Webcannon Site";
const SITE_DESCRIPTION = "A website built from the webcannon template: Next.js pages router, Ant Design, client-side React Router SPA.";

export const buildIndexMetadata = (requestPath: string): IndexPageProps => {
    return {
        canonicalPath: requestPath === "/" ? "/" : requestPath,
        description: SITE_DESCRIPTION,
        title: SITE_TITLE,
    };
};