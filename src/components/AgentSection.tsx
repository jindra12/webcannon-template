import * as React from "react";

import { Flex, Typography } from "antd";

import { GITHUB_URL } from "../constants";

import styles from "./AgentSection.module.scss";
import { LeafAccent } from "./LeafAccent";

const RIG_FACTS = [
    [
        "The box",
        "AMD GPU (ROCm) plus 128 GB RAM and a CPU-only specialist lane, bare metal in Prague. Self-hosted everything, no cloud dependencies, no per-token billing surprises.",
    ],
    [
        "Inference router",
        "llama-swap hot-swaps resident models on demand: Qwen-family chat/coding models at up to 512K context, plus fine-tuned specialists.",
    ],
    [
        "CPU specialists",
        "Deep-research synthesis (MiroThinker), translation (Hy-MT2-30B), quick subtasks (MiniCPM), orchestrated under one main reasoning model.",
    ],
    [
        "Image/video lane",
        "ComfyUI with FLUX-class image models and Wan video; custom trained/abliterated models where off-the-shelf won't cut it.",
    ],
    [
        "Knowledge layer",
        "Local RAG (Qdrant plus embedding model) grounds every agent session in project facts, with anti-hallucination discipline enforced across all copilots.",
    ],
    [
        "Autonomous workers",
        "Scheduled agent tasks, headless deep-research sessions, multi-agent site-building pipelines.",
    ],
];

const VALUE_PROPS = [
    "Privacy-first: nothing leaves the box unless the client needs it. Your code and product never become third-party training data.",
    "Safety: sensitive code never touches third-party APIs; everything runs on hardware the client can point at.",
    "No subscription costs: self-hosted inference means no per-seat or per-token fees layered onto your project.",
    "Actively maintained on the open-weights wave: the stack tracks current models, not last year's API pricing.",
];

export const AgentSection: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="here-is-my-agent">
            <LeafAccent className={styles.leaf} />
            <Typography.Title level={2}>Here&rsquo;s my agent</Typography.Title>
            <Typography.Paragraph className={styles.lead}>
                Hire Jan, hire the machine too. Jan runs a private AI engineering infrastructure (&ldquo;Oracle of
                Prague&rdquo;) on bare metal in Prague and builds with it daily. The whole rig is itself engineered in
                the open: <Typography.Link href={GITHUB_URL}>github.com/jindra12</Typography.Link>.
            </Typography.Paragraph>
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
                        Practical output: rapid prototyping, code archaeology across huge repos, overnight research
                        batches, generated docs/tests, end-to-end site generation, TTS/voice work, music, SVG and video.
                        Turnkey proof:{" "}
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
