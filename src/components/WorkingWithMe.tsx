import * as React from "react";

import { Typography } from "antd";

import styles from "./WorkingWithMe.module.scss";

export const WorkingWithMe: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="working-with-me">
            <Typography.Title level={2}>Working with me</Typography.Title>
            <Typography.Paragraph>
                I prefer to work remotely and am available for contract-based projects. My range for independent work
                is 1,100&ndash;1,400 CZK per hour. I am also open to smaller, specialized tasks and to collaborating on
                open-source software.
            </Typography.Paragraph>
        </section>
    );
};

export default WorkingWithMe;
