import * as React from "react";

export const AnimatedText: React.FunctionComponent<{ as?: "h1" | "h2" | "p"; className?: string; text: string }> = (props) => {
    const Tag = props.as || "p";
    const duration = Math.min(1.4, 0.3 + props.text.length * 0.012);

    return (
        <Tag aria-label={props.text} className={props.className}>
            {Array.from(props.text).map((letter, index) =>
                letter === "\n" ? <br key={index} /> : (
                    <span
                        aria-hidden="true"
                        key={`${index}-${letter}`}
                        style={{
                            animationDelay: `${index * 12}ms`,
                            animationDuration: `${duration}s`,
                        }}
                    >
                        {letter}
                    </span>
                ),
            )}
        </Tag>
    );
};
