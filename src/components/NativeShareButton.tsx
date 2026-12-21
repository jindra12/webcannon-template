import * as React from "react";

import { RWebShare } from "react-web-share";

import { ShareAltOutlined } from "@ant-design/icons";
import { Button } from "antd";

const FALLBACK_SITES = [
    "copy", "facebook", "twitter", "linkedin", "reddit", "whatsapp", "telegram",
];

type NativeShareButtonProps = { className?: string; text: string; title: string };

export const NativeShareButton: React.FunctionComponent<NativeShareButtonProps> = (props) => {
    return (
        <RWebShare
            data={{ text: props.text, title: props.title, url: window.location.href }}
            sites={FALLBACK_SITES}
        >
            <Button className={`greenBtn ${props.className ?? ""}`} icon={<ShareAltOutlined />} size="large" type="primary">
                Share
            </Button>
        </RWebShare>
    );
};

export default NativeShareButton;