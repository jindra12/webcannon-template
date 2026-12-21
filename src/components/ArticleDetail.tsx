import * as React from "react";

import { useParams } from "react-router-dom";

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

    return (
        <main className={styles.page}>
            <img alt="" className={styles.hero} src={article.hero} />
            <Typography.Title level={1}>{article.title}</Typography.Title>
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