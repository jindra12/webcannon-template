import * as React from "react";

import { useNavigate, useParams } from "react-router-dom";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Tag, Typography } from "antd";
import DOMPurify from "dompurify";
import { marked } from "marked";

import styles from "./ArticleDetail.module.scss";
import { NativeShareButton } from "./NativeShareButton";

interface ArticleDoc {
    publishedAt?: number | null;
    title: string;
    perex: string;
    hero: string;
    content: string;
    createdAt: number;
    drafts?: Array<{ id: string } & Omit<ArticleDoc, "drafts">>;
}

const ArticleDetail: React.FunctionComponent = () => {
    const { id, draftId } = useParams<{ id: string; draftId?: string }>();
    const navigate = useNavigate();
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
        if (article) document.title = `${article.title} · Jan Jindráček`;
    }, [article]);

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

    if (error) return <div className={styles.page}><Typography.Text>{error}</Typography.Text></div>;
    if (!shown) {
        return <div className={styles.page}><Typography.Text>{article ? "No such draft." : "Loading…"}</Typography.Text></div>;
    }

    return (
        <div className={styles.page}>
            <div className={styles.hero}><img alt="" className={styles.heroImage} src={shown.hero} /></div>
            <div className={`${styles.topRow} ${styles.bodyTop}`}>
                <Typography.Title className={styles.title} level={1}>
                    {shown.title}
                    {draftId ? <Tag color="orange">Draft</Tag> : null}
                </Typography.Title>
                <NativeShareButton className={`${styles.shareButton} ${styles.shareDesktop}`} text={shown.perex} title={shown.title} variant="popover" />
            </div>
            <div className={styles.bodyColumn}>
                {shown.publishedAt ? (
                <Typography.Text className={styles.published} type="secondary">
                    Published {new Date(shown.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                </Typography.Text>
            ) : null}
            <Typography.Paragraph className={styles.perex}>{shown.perex}</Typography.Paragraph>
                {/* Content is author-supplied markdown, sanitized before injection. */}
                <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(shown.content) as string) }}
                />
                <NativeShareButton className={styles.shareMobile} text={shown.perex} title={shown.title} variant="native" />
                <Button className="greenBtn" icon={<ArrowLeftOutlined aria-hidden="true" />} onClick={() => navigate("/articles")} type="primary">All articles</Button>
            </div>
        </div>
    );
};

export default ArticleDetail;
