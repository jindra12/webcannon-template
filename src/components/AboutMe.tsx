import * as React from "react";

import { Flex, Image, List, Table, Typography } from "antd";
import type { TableProps } from "antd";

import { EDUCATION, EXPERIENCE } from "../constants";
import type { ExperienceRow } from "../constants";

import styles from "./AboutMe.module.scss";

const experienceColumns: TableProps<ExperienceRow>["columns"] = [
    { dataIndex: "period", key: "period", title: "Period", width: 190 },
    { dataIndex: "role", key: "role", title: "Role" },
    { dataIndex: "organisation", key: "organisation", title: "Where" },
    { dataIndex: "notes", key: "notes", title: "Focus" },
];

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
                        Software developer focused on web applications, developer experience and pragmatic delivery.
                        TypeScript and React across the full stack, plus Python (Django), C#, .NET Core and Payload CMS.
                        Based in Prague, independent since 17 August 2015. Czech (native) and English (fluent working).
                    </Typography.Paragraph>
                    <Typography.Paragraph>
                        AI-assisted development is part of the daily toolkit: the person you hire works with a private
                        AI engineering rig, so you effectively hire a force multiplier. More below, in
                        &ldquo;Here&rsquo;s my agent&rdquo;.
                    </Typography.Paragraph>
                </div>
            </Flex>
            <Table
                className={styles.experience}
                columns={experienceColumns}
                dataSource={EXPERIENCE}
                pagination={false}
                rowKey="period"
                size="small"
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
