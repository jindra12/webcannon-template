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

const IndexPage: React.FunctionComponent<IndexPageProps> = (props) => {
    return (
        <>
            <AppHead
                description={props.description}
                canonicalPath={props.canonicalPath}
                jsonLd={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        name: props.title,
                        description: props.description,
                    },
                ]}
            />
            <PublicContent />
            <Dynamic />
        </>
    );
};

export default IndexPage;
