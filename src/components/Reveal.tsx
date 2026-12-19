import * as React from "react";

/**
 * One-shot scroll-into-view entrance for a section: fades and lifts children ~14px
 * once. Static under prefers-reduced-motion (see index.scss).
 */
export const Reveal: React.FunctionComponent<{ children: React.ReactNode; id?: string }> = (props) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.disconnect();
                    }
                });
            },
            { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={visible ? "reveal reveal-visible" : "reveal"} id={props.id} ref={ref}>
            {props.children}
        </div>
    );
};

export default Reveal;