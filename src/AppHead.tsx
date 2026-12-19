import * as React from "react";

import Head from "next/head";

import { AGENT_DISCOVERY_LINKS, AI_DISCOVERY_GUIDES, AI_DISCOVERY_HINT } from "./constants";
import { SITE_URL } from "./siteUrl";

export type AppHeadProps = {
    jsonLd?: Record<string, unknown>[];
    title?: string;
    description?: string;
    canonicalPath?: string;
    noIndex?: boolean;
    siteUrl?: string;
    imageUrl?: string;
    imageAlt?: string;
    ogType?: string;
};

const DEFAULT_TITLE = "Jan Jindráček · Senior Frontend & Full-stack Developer";
const DEFAULT_DESCRIPTION =
    "Jan Jindráček: senior frontend and full-stack developer in Prague, shipping with a private AI engineering rig.";
const DEFAULT_PREVIEW_IMAGE = "/preview-image.png";

export const AppHead: React.FunctionComponent<AppHeadProps> = (props) => {
    const titleValue = props.title || DEFAULT_TITLE;
    const descriptionValue = `${props.description || DEFAULT_DESCRIPTION} ${AI_DISCOVERY_HINT}`;
    const resolvedSiteUrl = props.siteUrl || SITE_URL;
    const canonicalUrl = props.canonicalPath ? `${resolvedSiteUrl}${props.canonicalPath}` : undefined;
    const robotsValue = props.noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large";
    const imageUrl = props.imageUrl || DEFAULT_PREVIEW_IMAGE;
    const imageAlt = props.imageAlt || titleValue;
    const ogType = props.ogType || "website";

    return (
        <Head>
            <meta charSet="utf-8" />
            <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#FDFCF8" />
            <meta name="robots" content={robotsValue} />
            <meta name="description" content={descriptionValue} />
            {AGENT_DISCOVERY_LINKS.map((link) => (
                <link key={link.rel} rel={link.rel} href={link.href} type={link.type} />
            ))}
            {AI_DISCOVERY_GUIDES.map((guide) => (
                <link key={guide.path} rel="help" type={guide.type} title={guide.name} href={guide.path} />
            ))}
            <meta property="og:title" content={titleValue} />
            <meta property="og:description" content={descriptionValue} />
            {imageUrl && <meta property="og:image" content={imageUrl} />}
            {imageUrl && <meta property="og:image:alt" content={imageAlt} />}
            {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
            <meta property="og:type" content={ogType} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={titleValue} />
            <meta name="twitter:description" content={descriptionValue} />
            {imageUrl && <meta name="twitter:image" content={imageUrl} />}
            {imageUrl && <meta name="twitter:image:alt" content={imageAlt} />}
            {canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}
            {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
            <link rel="apple-touch-icon" href="/logo192.png" />
            <link rel="manifest" href="/manifest.json" />
            <title>{titleValue}</title>
            {(props.jsonLd || []).map((entry, index) => (
                <script
                    key={`jsonld-${index}`}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
                />
            ))}
        </Head>
    );
};
