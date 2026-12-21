import * as React from "react";

import { RWebShare } from "react-web-share";

import { CopyOutlined, DownOutlined, FacebookFilled, LinkedinFilled, RedditSquareFilled, SendOutlined, TwitterSquareFilled, WechatFilled } from "@ant-design/icons";
import { Button, Flex, Popover, Typography, message } from "antd";

type NativeShareButtonProps = { className?: string; text: string; title: string };

const NARROW_QUERY = "(max-width: 799px)";

const socialLinks = (url: string, text: string, title: string) => [
    { key: "x", icon: <TwitterSquareFilled />, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
    { key: "facebook", icon: <FacebookFilled />, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { key: "linkedin", icon: <LinkedinFilled />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { key: "reddit", icon: <RedditSquareFilled />, href: `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}` },
    { key: "whatsapp", icon: <WechatFilled />, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { key: "telegram", icon: <SendOutlined />, href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
];

/** Mobile: the bare button triggers the native share sheet (block row).
 *  Desktop: a click-open popover of social targets + copy link, centred on the button. */
export const NativeShareButton: React.FunctionComponent<NativeShareButtonProps> = (props) => {
    const [narrow, setNarrow] = React.useState(false);

    React.useEffect(() => {
        const query = window.matchMedia(NARROW_QUERY);
        const update = () => setNarrow(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    const url = typeof window === "undefined" ? "" : window.location.href;
    const shareData = { text: props.text, title: props.title, url };

    if (narrow) {
        return (
            <span className={props.className}>
                <RWebShare data={shareData}>
                    <Button block className="greenBtn" icon={<DownOutlined rotate={-90} />} size="large" type="primary">
                        Share
                    </Button>
                </RWebShare>
            </span>
        );
    }

    const sites = socialLinks(url, props.text, props.title);
    const content = (
        <Flex vertical gap={4} style={{ minWidth: 220 }}>
            <Flex gap={12} justify="center" wrap>
                {sites.map((site) => (
                    <Typography.Link
                        href={site.href}
                        key={site.key}
                        rel="noopener noreferrer"
                        target="_blank"
                        style={{ fontSize: 20 }}
                    >
                        {site.icon}
                    </Typography.Link>
                ))}
            </Flex>
            <Button
                block
                icon={<CopyOutlined />}
                onClick={async () => {
                    try {
                        await navigator.clipboard.writeText(url);
                        message.success("Link copied.");
                    } catch {
                        message.error("Copy failed.");
                    }
                }}
                type="text"
            >
                Copy link
            </Button>
            <RWebShare data={shareData}>
                <Button block type="text">Share via…</Button>
            </RWebShare>
        </Flex>
    );

    return (
        <Popover arrow={false} content={content} open={undefined} placement="bottom" trigger="click">
            <Button aria-haspopup="menu" className={`greenBtn ${props.className ?? ""}`} icon={<ShareGlyph />} type="primary">
                Share
                <DownOutlined />
            </Button>
        </Popover>
    );
};

const ShareGlyph = () => <svg aria-hidden height="1em" viewBox="0 0 24 24" width="1em"><path d="M18 16a3 3 0 0 0-2.2 3.6l-7-2.8a3 3 0 0 0-.5-4.2l6-3.4A3 3 0 1 0 13.7 7l-6 3.4a3 3 0 1 0-1.4 5.2l8.3 3.3A3 3 0 1 0 18 16Z" fill="currentColor" /></svg>;

export default NativeShareButton;
