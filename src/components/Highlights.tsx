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
                        , including <strong>62 to liberland_frontend</strong>, ~13 to liberland-blockchain-middleware, 3
                        to substrate: sustained crypto-frontend work on Polkadot/Ethereum stacks.
                    </span>,
                    <span key="commits">
                        <strong>3,200+ commits</strong> indexed under his public email, active since September 2015.
                    </span>,
                    <span key="throw-expression">
                        <strong>
                            <Typography.Link href="https://www.npmjs.com/package/throw-expression-dev">
                                throw-expression
                            </Typography.Link>
                        </strong>{" "}
                        (~5,700 downloads/week): zero-dependency TypeScript implementation of the TC39 throw-expressions
                        proposal. Throws errors inside expressions via <code>Throw</code>, <code>throwIfNull</code>,{" "}
                        <code>throwIfUndefined</code>, <code>throwIfFalsy</code>, with clean native-looking stack
                        traces.
                    </span>,
                    <span key="react-rss">
                        <strong>
                            <Typography.Link href="https://www.npmjs.com/package/react-rss">react-rss</Typography.Link>
                        </strong>{" "}
                        (~440 downloads/week): dependency-free React HOC that fetches and renders any RSS feed from any
                        URL.
                    </span>,
                    <span key="jonscript">
                        Author of <strong>JonScript</strong>: a prototypal-inheritance language transpiled to TypeScript
                        (master&rsquo;s thesis project). OSS maintenance beyond own repos: fixes/docs for
                        throw-expression, thirdweb contract issue analysis, MetaMask phishing-detection, magnitude.
                    </span>,
                ]}
                itemLayout="vertical"
                size="small"
            />
        </section>
    );
};

export default Highlights;
