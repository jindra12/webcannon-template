import * as React from "react";

import { Link } from "react-router-dom";

import { SearchOutlined } from "@ant-design/icons";
import { Input, List, Typography } from "antd";

import styles from "./Articles.module.scss";
import { NativeShareButton } from "./NativeShareButton";

interface ArticleItem {
    _id: string;
    title: string;
    perex: string;
    image: string;
    publishedAt?: number | null;
    createdAt: number;
}

const Articles: React.FunctionComponent = () => {
    const [query, setQuery] = React.useState("");
    const [page, setPage] = React.useState(1);
    const [data, setData] = React.useState<{ items: ArticleItem[]; total: number; pages: number } | null>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => { document.title = "Articles · Jan Jindráček"; }, []);

    React.useEffect(() => {
        let cancelled = false;
        setLoading(true);
        const params = new URLSearchParams({ page: String(page), limit: "10" });
        if (query.trim()) params.set("q", query.trim());
        fetch(`/api/articles?${params.toString()}`)
            .then((response) => response.json())
            .then((json) => { if (!cancelled) setData(json); })
            .catch(() => { if (!cancelled) setData({ items: [], total: 0, pages: 0 }); })
            .finally(() => { if (!cancelled) setLoading(false); });
        return () => { cancelled = true; };
    }, [query, page]);

    return (
        <div className={styles.page}>
            <Typography.Title level={1}>Articles</Typography.Title>
            <Input
                allowClear
                className={styles.search}
                onChange={(event) => { setQuery(event.target.value); setPage(1); }}
                placeholder="Search articles…"
                prefix={<SearchOutlined aria-hidden="true" />}
                size="large"
                value={query}
            />
            <List
                itemLayout="horizontal"
                loading={loading}
                pagination={{
                    current: page,
                    onChange: setPage,
                    pageSize: 10,
                    total: data?.total ?? 0,
                }}
                dataSource={data?.items ?? []}
                locale={{ emptyText: "Nothing found — try different words." }}
                renderItem={(item) => (
                    <List.Item
                        actions={[
                            <NativeShareButton className={styles.shareMobile} key="share-m" text={item.perex} title={item.title} variant="native" />,
                            <NativeShareButton className={styles.shareDesktop} key="share-d" text={item.perex} title={item.title} variant="popover" />,
                        ]}
                        className={styles.item}
                    >
                        <img alt="" className={styles.thumb} height={72} src={item.image} width={96} />
                        <List.Item.Meta
                            description={(
                                <>
                                    {item.publishedAt ? (
                                        <Typography.Text type="secondary">
                                            Published {new Date(item.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                                        </Typography.Text>
                                    ) : null}
                                    <br />
                                    {item.perex}
                                </>
                            )}
                            title={<Link to={`/articles/${item._id}`}>{item.title}</Link>}
                        />
                    </List.Item>
                )}
            />
        </div>
    );
};

export default Articles;