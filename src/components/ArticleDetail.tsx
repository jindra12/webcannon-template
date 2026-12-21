import * as React from "react";

import { Link, useParams } from "react-router-dom";

import { Typography } from "antd";
import DOMPurify from "dompurify";
import { marked } from "marked";
import "web-share";

import { NativeShareButton } from "./NativeShareButton";

import styles from "./ArticleDetail.module.scss";

interface ArticleDoc {
    title: string;
    perex: string;
    hero: string;
    content: string;
    createdAt: number;
    drafts?: Array<{ id: string } & Omit<ArticleDoc, "drafts">>;
}

const ArticleDetail: React.FunctionComponent = () => {
    const { id, draftId } = useParams<{ id: string; draftId?: string }>();
    const [article, setArticle] = React.useState<ArticleDoc | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    // A draft renders through the same view: /articles/:id/:draftId shows the
    // candidate fields instead of the published ones; lists never show drafts.
    const shown = React.useMemo(() => {
        if (!article) return null;
        if (!draftId) return article;
        const draft = (article.drafts ?? []).find((d) => d.id === draftId);
        return draft ? { ...article, ...draft } : null;
    }, [article, draftId]);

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
    if (!shown) {
        return <main className={styles.page}><Typography.Text>{article ? "No such draft." : "Loading…"}</Typography.Text></main>;
    }

    return (
        <main className={styles.page}>
            <img alt="" className={styles.hero} src={shown.hero} />
            <div className={styles.topRow}>
                <Typography.Title className={styles.title} level={1}>
                    {shown.title}
                    {draftId ? <Typography.Tag color="orange">Draft</Typography.Tag> : null}
                </Typography.Title>
                <NativeShareButton className={styles.shareButton} text={shown.perex} title={shown.title} />
            </div>
            <Typography.Paragraph className={styles.perex}>{shown.perex}</Typography.Paragraph>
            {/* Content is author-supplied markdown, sanitized before injection. */}
            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(shown.content) as string) }}
            />
            <Link className={styles.backLink} to="/articles">&larr; All articles</Link>
        </main>
    );
};

export default ArticleDetail;
