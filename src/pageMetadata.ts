import type { IndexPageProps } from "./pages/index";

const SITE_TITLE = "Appetite · Hans Heinrich";
const SITE_DESCRIPTION = "Appetite, a deadpan and explicit political satire by Hans Heinrich.";

export const buildIndexMetadata = (requestPath: string): IndexPageProps => ({
    canonicalPath: requestPath === "/" ? "/" : requestPath,
    description: SITE_DESCRIPTION,
    title: SITE_TITLE,
});
