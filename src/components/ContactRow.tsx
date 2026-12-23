import * as React from "react";

import { LinkedinOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { Space, Typography } from "antd";

import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, LINKEDIN_URL } from "../constants";

import styles from "./ContactRow.module.scss";

export const ContactRow: React.FunctionComponent = () => {
    return (
        <section className={styles.section} id="contact">
            <Space size="large" wrap>
                <Typography.Link href={`mailto:${CONTACT_EMAIL}`}>
                    <MailOutlined aria-hidden="true" /> {CONTACT_EMAIL}
                </Typography.Link>
                <Typography.Link href={`tel:${CONTACT_PHONE_TEL}`}>
                    <PhoneOutlined aria-hidden="true" /> {CONTACT_PHONE_DISPLAY}
                </Typography.Link>
                <Typography.Link href={LINKEDIN_URL} rel="me" target="_blank">
                    <LinkedinOutlined aria-hidden="true" /> LinkedIn
                </Typography.Link>
            </Space>
        </section>
    );
};

export default ContactRow;
