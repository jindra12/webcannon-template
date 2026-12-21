import * as React from "react";

import { AppHead } from "../AppHead";
import { PublicContent } from "../components/PublicContent";
import { CONTACT_EMAIL, CONTACT_PHONE_TEL, GITHUB_URL, LINKEDIN_URL, NPM_URL } from "../constants";
import { Dynamic } from "../Dynamic";
import { buildIndexMetadata } from "../pageMetadata";

export type IndexPageProps = {
    announcement?: { title: string; content: string } | null;
    canonicalPath: string;
    description: string;
    title: string;
};

export const getServerSideProps = async ({ req }: { req: { url?: string } }) => {
    const pathname = (req.url || "/").split("?")[0];
    let announcement: { title: string; content: string } | null = null;
    try {
        const base = process.env.REACT_APP_BASE_URL || `http://127.0.0.1:${process.env.PORT || 6000}`;
        const response = await fetch(`${base}/api/announcement`);
        if (response.ok) announcement = await response.json();
    } catch {
        announcement = null;
    }

    return { props: { ...buildIndexMetadata(pathname, announcement), announcement } };
};

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    address: { "@type": "PostalAddress", addressCountry: "CZ", addressLocality: "Prague" },
    birthDate: "1996-07-06",
    email: CONTACT_EMAIL,
    jobTitle: "Senior Frontend & Full-stack Developer",
    name: "Jan Jindráček",
    sameAs: [LINKEDIN_URL, GITHUB_URL, NPM_URL],
    telephone: CONTACT_PHONE_TEL,
};

const IndexPage: React.FunctionComponent<IndexPageProps> = (props) => {
    return (
        <>
            <AppHead
                canonicalPath={props.canonicalPath}
                description={props.description}
                jsonLd={[
                    personJsonLd,
                    {
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        description: props.description,
                        name: props.title,
                    },
                ]}
            />
            <div className="interactive-app">
                <Dynamic />
            </div>
            <PublicContent announcement={props.announcement} />
        </>
    );
};

export default IndexPage;
