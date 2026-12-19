import * as React from "react";

import { Typography } from "antd";

import styles from "./WorkingWithMe.module.scss";

export const WorkingWithMe: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="working-with-me">
            <Typography.Title level={2}>Working with me</Typography.Title>
            <Typography.Paragraph>
                I do full-time independent work and prefer remote arrangements. My range is 1,100&ndash;1,400 CZK per
                hour. I am also open to much lower salaries or volunteering on a part-time basis, and to smaller
                specialized tasks and open-source collaboration.
            </Typography.Paragraph>
        </section>
    );
};

export default WorkingWithMe;
