import * as React from "react";

import { Typography } from "antd";

import { GITHUB_URL, NPM_URL } from "../constants";

import styles from "./Highlights.module.scss";
import { GitHubMark, NpmMark } from "./Marks";


export const Highlights: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="highlights">
            <Typography.Title level={2}>Public work</Typography.Title>
            <Typography.Paragraph className={styles.linkRow}>
                <GitHubMark />{" "}
                <Typography.Link href={GITHUB_URL}>
                    <span className={styles.fullLabel}>github.com/jindra12</span>
                    <span className={styles.shortLabel}>GitHub</span>
                </Typography.Link>{" "}
                · <NpmMark />{" "}
                <Typography.Link href={NPM_URL}>
                    <span className={styles.fullLabel}>npmjs.com/~jindra12</span>
                    <span className={styles.shortLabel}>npm</span>
                </Typography.Link>
            </Typography.Paragraph>
            <Typography.Paragraph>
                Since 2015 I have made more than 3,200 commits to public repositories and authored 177 pull requests.
                This includes 62 updates for the web app of Liberland, a self-declared virtual micro-nation, where
                real citizens used the site to take part in a self-governed project.
            </Typography.Paragraph>
            <Typography.Paragraph>
                Developers reuse my tools every week.{" "}
                <Typography.Link href="https://www.npmjs.com/package/throw-expression">throw-expression</Typography.Link>{" "}
                (version 2.1.0, 5,880 downloads last week) offers a way of writing code that helps prevent failures
                from passing silently.{" "}
                <Typography.Link href="https://www.npmjs.com/package/react-rss">react-rss</Typography.Link> puts any
                news feed onto any website; it is my most-starred project. I also help maintain other open-source
                projects so they stay stable and useful.
            </Typography.Paragraph>
            <Typography.Paragraph>
                And I designed my own programming language,{" "}
                <strong>JonScript</strong>, which grew out of my master&rsquo;s thesis on making code kinder to humans.
            </Typography.Paragraph>        </section>
    );
};

export default Highlights;
