/* eslint-disable import/no-default-export */
import type { GetServerSidePropsContext, NextApiResponse } from "next";

import { routes } from "../routes";
import { buildSiteUrl } from "../siteUrl";

const SitemapXml = () => null;

const PUBLIC_PATHS = ["", routes.about.getLink()];

export const getServerSideProps = async ({ res }: GetServerSidePropsContext & { res: NextApiResponse }) => {
    const urls = PUBLIC_PATHS.map((path) => `  <url><loc>${buildSiteUrl(path)}</loc></url>`).join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.write(xml);
    res.end();

    return { props: {} };
};

export default SitemapXml;