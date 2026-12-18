import * as React from "react";

import { List, Space, Typography } from "antd";

import { routes } from "../routes";

const CONTENT_LINKS = [
    { name: "About this site", url: routes.about.getLink() },
    { name: "AI reader guide (plain text)", url: "/LLM.txt" },
    { name: "Sitemap", url: "/sitemap.xml" },
];

/** Real, visible SSR HTML for crawlers and AI readers until hydration replaces it with the interactive app. */
export const PublicContent: React.FunctionComponent = () => {
    return (
        <Typography className="public-content">
            <Typography.Title level={1}>Webcannon Site</Typography.Title>
            <Typography.Paragraph>
                A website built from the webcannon template: Next.js pages router, Ant Design, client-side React Router.
            </Typography.Paragraph>
            <Space direction="vertical">
                <List
                    dataSource={CONTENT_LINKS}
                    renderItem={(item) => (
                        <List.Item>
                            <Typography.Link href={item.url}>{item.name}</Typography.Link>
                        </List.Item>
                    )}
                />
            </Space>
        </Typography>
    );
};