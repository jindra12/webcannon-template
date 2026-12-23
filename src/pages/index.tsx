import * as React from "react";

import { AppHead } from "../AppHead";
import { PublicContent } from "../components/PublicContent";
import { Dynamic } from "../Dynamic";
import { buildIndexMetadata } from "../pageMetadata";

export type IndexPageProps = {
    canonicalPath: string;
    description: string;
    title: string;
};

export const getServerSideProps = async ({ req }: { req: { url?: string } }) => {
    const pathname = (req.url || "/").split("?")[0];
    return { props: buildIndexMetadata(pathname) };
};

const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    author: { "@type": "Person", name: "Hans Heinrich" },
    description: "A deadpan and explicit political satire.",
    name: "Appetite",
};

const IndexPage: React.FunctionComponent<IndexPageProps> = (props) => {
    return (
        <>
            <AppHead
                canonicalPath={props.canonicalPath}
                description={props.description}
                jsonLd={[
                    bookJsonLd,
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
            <PublicContent />
        </>
    );
};

export default IndexPage;
