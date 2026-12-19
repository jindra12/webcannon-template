import * as React from "react";

import { Typography } from "antd";

import { BUILD_NOTE_BRANCH_URL, BUILD_NOTE_REPO_URL } from "../constants";

import styles from "./BuildNote.module.scss";

export const BuildNote: React.FunctionComponent = () => {
    return (
        <section aria-labelledby="build-note-heading" className={styles.buildNote}>
            <div className={styles.inner}>
                <Typography.Title id="build-note-heading" level={2}>
                    How this site is built
                </Typography.Title>
                <Typography.Paragraph>
                    This page runs on{" "}
                    <Typography.Link href={BUILD_NOTE_REPO_URL}>webcannon-template</Typography.Link>
                    , a turnkey Next.js site scaffold maintained on Jan&rsquo;s private machine. The live version
                    deploys from the{" "}
                    <Typography.Link href={BUILD_NOTE_BRANCH_URL}>rel/jan-jindracek</Typography.Link> branch of
                    that repository.
                </Typography.Paragraph>
                <ol className={styles.steps}>
                    <li>
                        The site is authored on the Oracle rig: Jan&rsquo;s AI agent writes the components
                        against his own CV documents.
                    </li>
                    <li>
                        Typecheck, lint and Cypress component tests run on a Contabo test bench before anything
                        ships.
                    </li>
                    <li>
                        The green branch is deployed behind nginx with automatic HTTPS, no third-party hosting
                        involved.
                    </li>
                </ol>
                <Typography.Paragraph>
                    Same pipeline, same privacy rules apply to your project: it can be built and hosted entirely
                    on private hardware.
                </Typography.Paragraph>
            </div>
        </section>
    );
};

export default BuildNote;