import * as React from "react";

import { Flex, Image, List, Timeline, Typography } from "antd";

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
                Education
            </Typography.Title>
            <List
                dataSource={EDUCATION}
                renderItem={(item) => (
                    <List.Item>
                        <Typography.Text strong>{item.year}</Typography.Text>&nbsp;&nbsp;{item.degree}, thesis:{" "}
                        {item.thesis}
                    </List.Item>
                )}
                size="small"
            />
        </section>
    );
};

export default AboutMe;
