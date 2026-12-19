import * as React from "react";

import { Typography } from "antd";

import { BUILD_NOTE_BRANCH_URL, BUILD_NOTE_REPO_URL } from "../constants";

import styles from "./BuildNote.module.scss";

export const BuildNote: React.FunctionComponent = () => {
    return (
        <section aria-labelledby="build-note-heading" className={styles.buildNote}>
                <Typography.Title id="build-note-heading" level={2}>
                    How this site is built
                </Typography.Title>
                <Typography.Paragraph>
                    I used an automated pipeline to write, test and deploy this site. I guided the process by giving my
                    AI my professional documents and a conversation. The site lives on hardware I own, so there are no
                    monthly rental fees behind it. It runs on{" "}
                    <Typography.Link href={BUILD_NOTE_REPO_URL}>webcannon-template</Typography.Link>, deployed from
                    the{" "}
                    <Typography.Link href={BUILD_NOTE_BRANCH_URL}>rel/jan-jindracek</Typography.Link> branch of that
                    repository.
                </Typography.Paragraph>
        </section>
    );
};

export default BuildNote;