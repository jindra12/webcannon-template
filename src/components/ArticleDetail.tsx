import * as React from "react";

import "web-share";

import { ShareAltOutlined } from "@ant-design/icons";
import { useParams } from "react-router-dom";

import { Button, message } from "antd";

import { Typography } from "antd";
import DOMPurify from "dompurify";
import { marked } from "marked";

import styles from "./ArticleDetail.module.scss";

interface ArticleDoc {
    title: string;
    perex: string;
    hero: string;
    content: string;
    createdAt: number;
}

const ArticleDetail: React.FunctionComponent = () => {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = React.useState<ArticleDoc | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        let cancelled = false;
        fetch(`/api/articles/${id}`)
            .then(async (response) => {
                if (!response.ok) throw new Error("Not found");
                return response.json();
            })
            .then((json) => { if (!cancelled) setArticle(json); })
            .catch(() => { if (!cancelled) setError("This article does not exist (yet)."); });
        return () => { cancelled = true; };
    }, [id]);

    if (error) return <main className={styles.page}><Typography.Text>{error}</Typography.Text></main>;
    if (!article) return <main className={styles.page}><Typography.Text>Loading…</Typography.Text></main>;

    // Plain closure: component has early returns above, hooks rules forbid a hook here.
    const share = async () => {
        const data = { title: article.title, text: article.perex, url: window.location.href };
        try {
            if (navigator.canShare && !navigator.canShare(data)) throw new Error("unsupported");
            await navigator.share(data);
        } catch {
            // Desktop without Web Share (or user cancel): fall back to clipboard.
            try {
                await navigator.clipboard.writeText(window.location.href);
                message.success("Link copied.");
            } catch {
                message.error("Copy failed.");
            }
        }
    };

    return (
        <main className={styles.page}>
            <img alt="" className={styles.hero} src={article.hero} />
            <div className={styles.topRow}>
                <Typography.Title className={styles.title} level={1}>{article.title}</Typography.Title>
                <Button icon={<ShareAltOutlined />} onClick={share} type="text">Share</Button>
            </div>
            <Typography.Paragraph className={styles.perex}>{article.perex}</Typography.Paragraph>
            {/* Content is author-supplied markdown, sanitized before injection. */}
            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(article.content) as string) }}
            />
        </main>
    );
};

export default ArticleDetail;