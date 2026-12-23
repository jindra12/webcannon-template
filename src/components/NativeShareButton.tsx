import * as React from "react";

import { RWebShare } from "react-web-share";

import { CopyOutlined, ShareAltOutlined, FacebookFilled, LinkedinFilled, RedditSquareFilled, SendOutlined, TwitterSquareFilled, WechatFilled } from "@ant-design/icons";
import { Button, Flex, Popover, Typography, message } from "antd";

type NativeShareButtonProps = { className?: string; text: string; title: string; variant?: "native" | "popover" };

const socialLinks = (url: string, text: string, title: string) => [
    { key: "x", icon: <TwitterSquareFilled aria-hidden="true" />, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
    { key: "facebook", icon: <FacebookFilled aria-hidden="true" />, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { key: "linkedin", icon: <LinkedinFilled aria-hidden="true" />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { key: "reddit", icon: <RedditSquareFilled aria-hidden="true" />, href: `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}` },
    { key: "whatsapp", icon: <WechatFilled aria-hidden="true" />, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { key: "telegram", icon: <SendOutlined aria-hidden="true" />, href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}` },
];

/** variant="native": bare button opens the native share sheet (mobile).
 *  variant="popover": click opens a centred square panel of social targets + copy link (desktop). */
export const NativeShareButton: React.FunctionComponent<NativeShareButtonProps> = (props) => {
    const narrow = props.variant !== "popover";

    const url = typeof window === "undefined" ? "" : window.location.href;
    const shareData = { text: props.text, title: props.title, url };

    if (narrow) {
        return (
            <span className={props.className}>
                <RWebShare data={shareData}>
                    <Button block className="greenBtn" icon={<ShareAltOutlined aria-hidden="true" />} size="large" type="primary">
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
                        aria-label={`Share on ${site.key}`}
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
                icon={<CopyOutlined aria-hidden="true" />}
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
        <Popover
            arrow={false}
            content={content}
            overlayStyle={{
                borderRadius: 0,
                left: "50%",
                position: "fixed",
                top: "50%",
                transform: "translate(-50%, -50%)",
            }}
            placement="bottom"
            trigger="click"
        >
            <Button aria-haspopup="menu" className={`greenBtn ${props.className ?? ""}`} icon={<ShareAltOutlined aria-hidden="true" />} type="primary">
                Share
            </Button>
        </Popover>
    );
};

export default NativeShareButton;
