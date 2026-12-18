import * as React from "react";

import { Space, Typography } from "antd";

const About: React.FunctionComponent = () => {
    return (
        <Space direction="vertical" size="large">
            <Typography.Title level={1}>About</Typography.Title>
            <Typography.Paragraph>
                This page demonstrates client-side routing inside the webcannon template.
            </Typography.Paragraph>
        </Space>
    );
};

export default About;