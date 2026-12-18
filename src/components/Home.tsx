import * as React from "react";

import { Space, Typography } from "antd";

import { routes } from "../routes";

const Home: React.FunctionComponent = () => {
    return (
        <Space direction="vertical" size="large">
            <Typography.Title level={1}>Webcannon Site</Typography.Title>
            <Typography.Paragraph>
                A generic website template derived from the Liberland marketplace frontend stack.
            </Typography.Paragraph>
            <Typography.Link href={routes.about.getLink()}>Learn more about this site</Typography.Link>
        </Space>
    );
};

export default Home;