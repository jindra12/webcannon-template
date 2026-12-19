import * as React from "react";

import { List, Typography } from "antd";

import { GITHUB_URL, NPM_URL } from "../constants";

import styles from "./Highlights.module.scss";

export const Highlights: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="highlights">
            <Typography.Title level={2}>Public work</Typography.Title>
            <Typography.Paragraph>
                <Typography.Link href={GITHUB_URL}>github.com/jindra12</Typography.Link> ·{" "}
                <Typography.Link href={NPM_URL}>npmjs.com/~jindra12</Typography.Link>
            </Typography.Paragraph>
            <List
                className={styles.list}
                dataSource={[
                    <span key="prs">
                        <strong>
                            <Typography.Link href={GITHUB_URL}>177 pull requests authored</Typography.Link>
                        </strong>
                        , code changes I wrote and merged into large public projects, including 62 to the main web
                        app of Liberland, a self-declared virtual micro-nation state.
                    </span>,
                    <span key="commits">
                        <strong>3,200+ commits since 2015</strong>, a long record of steady, daily work in public view.
                    </span>,
                    <span key="throw-expression">
                        <strong>
                            <Typography.Link href="https://www.npmjs.com/package/throw-expression-dev">
                                throw-expression
                            </Typography.Link>
                        </strong>{" "}
                        (about 5,700 downloads per week): a small helper for writing code that fails loudly and
                        clearly when something goes wrong. Used by developers worldwide.
                    </span>,
                    <span key="react-rss">
                        <strong>
                            <Typography.Link href="https://www.npmjs.com/package/react-rss">react-rss</Typography.Link>
                        </strong>{" "}
                        (about 440 downloads per week): a tidy tool that puts any news feed onto any website.
                    </span>,
                    <span key="jonscript">
                        Creator of <strong>JonScript</strong>, a programming language I designed for my master&rsquo;s
                        thesis, plus ongoing help given to other open-source projects along the way.
                    </span>,
                ]}
                itemLayout="vertical"
                size="small"
            />
        </section>
    );
};

export default Highlights;
