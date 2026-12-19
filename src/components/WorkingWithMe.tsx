import * as React from "react";

import { Typography } from "antd";

import styles from "./WorkingWithMe.module.scss";

export const WorkingWithMe: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="working-with-me">
            <Typography.Title level={2}>Working with me</Typography.Title>
            <Typography.Paragraph>
                Preferred setup is remote/WFH. Preferred range: ~1,100&ndash;1,400 CZK/hour invoiced as OSV&#268;.
                Also genuinely open to free open-source collaboration and smaller side work.
            </Typography.Paragraph>
        </section>
    );
};

export default WorkingWithMe;
