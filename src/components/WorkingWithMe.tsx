import * as React from "react";

import { Typography } from "antd";

import styles from "./WorkingWithMe.module.scss";

export const WorkingWithMe: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="working-with-me">
            <Typography.Title level={2}>Working with me</Typography.Title>
            <Typography.Paragraph>
                Preferred setup is remote/WFH. Preferred rate: ~1,100 CZK/hour, which invoices at roughly 175&ndash;180k
                CZK/month as OSVČ (&asymp;136k CZK/month net equivalent after taxes and insurance, real-expense route).
                Also genuinely open to free open-source collaboration and smaller side work.
            </Typography.Paragraph>
        </section>
    );
};

export default WorkingWithMe;
