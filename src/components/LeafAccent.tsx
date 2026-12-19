import * as React from "react";

import styles from "./LeafAccent.module.scss";

/** Hand-authored leaf-on-branch accent, used sparingly at section corners. */
export const LeafAccent: React.FunctionComponent<{ className?: string }> = (props) => {
    return (
        <svg
            aria-hidden="true"
            className={`${styles.leaf} ${props.className ?? ""}`}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            viewBox="0 0 240 140"
        >
            <path d="M8 132 Q96 108 228 18" strokeWidth="3" />
            <path d="M52 118 C40 88 62 62 96 66 C92 98 72 114 52 118 Z" strokeWidth="3" />
            <path d="M112 96 C106 62 132 40 164 48 C154 82 132 94 112 96 Z" strokeWidth="3" />
            <path d="M176 62 C176 34 200 16 228 24 C218 52 196 62 176 62 Z" strokeWidth="3" />
            <path d="M84 100 L64 78 M138 76 L124 56 M198 46 L188 32" strokeWidth="2" />
        </svg>
    );
};

export default LeafAccent;
