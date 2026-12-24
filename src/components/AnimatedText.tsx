import * as React from "react";

export const AnimatedText: React.FunctionComponent<{ as?: "h1" | "h2" | "p"; className?: string; id?: string; text: string }> = (props) => {
    const Tag = props.as || "p";
    const duration = Math.min(1.4, 0.3 + props.text.length * 0.012);

    return (
        <Tag aria-label={props.text} className={props.className} id={props.id}>
            {props.text.split(/(\s+)/).map((part, index) => {
                if (part === "\n") return <br key={index} />;
                if (!part.trim()) return part;

                return (
                    <span aria-hidden="true" key={index} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                        {Array.from(part).map((letter, letterIndex) => (
                            <span
                                className="animated-letter"
                                key={letterIndex}
                                style={{
                                    animationDelay: `${(index + letterIndex) * 12}ms`,
                                    animationDuration: `${duration}s`,
                                    animationFillMode: "both",
                                    animationName: "letter-in",
                                }}
                            >
                                {letter}
                            </span>
                        ))}
                    </span>
                );
            })}
        </Tag>
    );
};
