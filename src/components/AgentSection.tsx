import * as React from "react";

import { Flex, Image, Typography } from "antd";

import { GITHUB_URL } from "../constants";

import styles from "./AgentSection.module.scss";

const RIG_FACTS = [
    [
        "The box",
        "A dedicated machine in Prague with a powerful graphics card and 128 GB of memory. Everything runs on hardware the client can point at, no cloud bills and no surprise fees.",
    ],
    [
        "Model lineup",
        "Several current open-weight AI models are kept resident, one of them able to read an entire book at once (up to 512 thousand tokens of context).",
    ],
    [
        "Specialists",
        "Helpers tuned for specific jobs: deep-research synthesis, translation between languages, and quick everyday tasks.",
    ],
    [
        "Image and video",
        "It draws illustrations and renders video whenever a project needs visuals, all generated locally.",
    ],
    [
        "Grounded answers",
        "Before answering it reads source documents, so results stay grounded in facts instead of guesses.",
    ],
    [
        "Automation",
        "It works overnight on scheduled jobs: research batches, tests, documentation, and full pipelines like this very website.",
    ],
];
const VALUE_PROPS = [
    "Privacy-first: your data stays with me. It never becomes part of any public training set.",
    "Safety: sensitive work never touches third-party services; everything runs on my own hardware.",
    "No subscription costs: my setup has none, so none get passed on to you.",
    "Actively maintained: I follow the latest open models closely, so you always get current capabilities.",
];
export const AgentSection: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="here-is-my-agent">
            <Typography.Title level={2}>Here&rsquo;s my agent</Typography.Title>
            <Flex align="flex-start" className={styles.portraitRow} gap={28} wrap>
                <Image
                    alt="Self-portrait of my AI collaborator"
                    className={styles.photo}
                    height={200}
                    preview={false}
                    src="/images/agent.jpg"
                    width={200}
                />
                <Typography.Paragraph className={styles.lead}>
                    Hire Jan, hire the machine too. I work with a private AI assistant that runs on my own hardware.
                    This very website was built using it: from a conversation to a working site. The rig itself is
                    engineered in the open: <Typography.Link href={GITHUB_URL}>github.com/jindra12</Typography.Link>.
                </Typography.Paragraph>
            </Flex>
            <Flex className={styles.columns} gap={32} wrap>
                <div className={styles.rig}>
                    <Typography.Title className={styles.subheading} level={3}>
                        The rig
                    </Typography.Title>
                    {RIG_FACTS.map(([title, body]) => (
                        <Typography.Paragraph className={styles.fact} key={title}>
                            <strong>{title}:</strong> {body}
                        </Typography.Paragraph>
                    ))}
                </div>
                <div className={styles.value}>
                    <Typography.Title className={styles.subheading} level={3}>
                        What clients get
                    </Typography.Title>
                    {VALUE_PROPS.map((prop) => (
                        <Typography.Paragraph key={prop}>{prop}</Typography.Paragraph>
                    ))}
                    <Typography.Paragraph>
                        What it does for your project: heavy research questions answered overnight, translations, full
                        written reports, drawings and videos, and websites delivered end to end. Proof, turnkey:{" "}
                        <Typography.Link href="https://github.com/jindra12/webcannon-template">
                            webcannon-template
                        </Typography.Link>
                        , a pipeline that turns a conversation into a deployed, tested website, which is how this very
                        site was built.
                    </Typography.Paragraph>
                </div>
            </Flex>
        </section>
    );
};

export default AgentSection;
