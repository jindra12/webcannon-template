import * as React from "react";

import { Flex, Image, Timeline, Typography } from "antd";

import { EDUCATION, EXPERIENCE } from "../constants";

import styles from "./AboutMe.module.scss";

export const AboutMe: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="here-is-me">
            <Typography.Title level={2}>Here&rsquo;s me</Typography.Title>
            <Flex align="flex-start" className={styles.introRow} gap={28} wrap>
                <Image
                    alt="Portrait of Jan Jindráček"
                    className={styles.photo}
                    height={200}
                    preview={false}
                    src="/images/jan.jpg"
                    width={200}
                />
                <div className={styles.intro}>
                    <Typography.Paragraph>
                        I am a senior web developer based in Prague. I have been an independent professional since
                        2015. I hold a Master&rsquo;s degree in information technology. I focus on building
                        reliable, accessible digital tools and I am comfortable explaining technical things in plain
                        language.
                    </Typography.Paragraph>
                    <Typography.Paragraph>
                        More about the other half of the team below, in &ldquo;Here&rsquo;s my agent&rdquo;.
                    </Typography.Paragraph>
                </div>
            </Flex>
            <Timeline
                className={styles.experience}
                items={EXPERIENCE.map((item) => ({
                    children: (
                        <>
                            <Typography.Text type="secondary">{item.period}</Typography.Text>
                            <br />
                            <strong>{item.role}</strong>, {item.organisation}. {item.notes}
                        </>
                    ),
                    key: item.period,
                }))}
            />
            <Typography.Title className={styles.subheading} level={3}>
                Education and how I think
            </Typography.Title>
            <Typography.Paragraph>
                I studied at the Czech Technical University in Prague, one of the leading computer science faculties in
                Central Europe, earning a Bachelor&rsquo;s degree in 2019 and a Master&rsquo;s in 2021. My work ranged
                from elegant ways of handling many cases in code to designing my own programming language, JonScript.
                Because I focus on those underlying principles, my work outlives temporary trends, and I can explain
                the technical parts patiently to non-technical partners.
            </Typography.Paragraph>
        </section>
    );
};

export default AboutMe;
