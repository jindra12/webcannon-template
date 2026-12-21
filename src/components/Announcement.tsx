import * as React from "react";

import { Link } from "react-router-dom";

import { Button } from "antd";
import DOMPurify from "dompurify";
import { marked } from "marked";

import styles from "./Announcement.module.scss";

type AnnouncementDoc = { title: string; content: string };

export const Announcement: React.FunctionComponent = () => {
    const [announcement, setAnnouncement] = React.useState<AnnouncementDoc | null>(null);

    React.useEffect(() => {
        let cancelled = false;
        fetch("/api/announcement")
            .then(async (response) => (response.ok ? response.json() : null))
            .then((json) => { if (!cancelled && json) setAnnouncement(json); })
            .catch(() => { /* silent: banner is optional */ });
        return () => { cancelled = true; };
    }, []);

    if (!announcement) return null;
    const html = DOMPurify.sanitize(marked.parse(announcement.content) as string);
    return (
        <section className={styles.banner}>
            <div className={styles.inner}>
                {/* Author-supplied markdown, sanitized before injection. */}
                <div
                    dangerouslySetInnerHTML={{ __html: html }}
                />
                <Button type="primary" size="small">
                    <Link to="/articles">Read the articles</Link>
                </Button>
            </div>
        </section>
    );
};

export default Announcement;
