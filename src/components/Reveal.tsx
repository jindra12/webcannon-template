import * as React from "react";

const ITEM_SELECTOR = "h1, h2, h3, p, .ant-list-item, .ant-timeline-item, ol";
const STAGGER_MS = 110;
const MAX_DELAY_MS = 660;

/**
 * Per-block entrance reveal. Every text block animates individually: blocks visible at
 * load reveal right away with a small stagger (line-by-line), blocks the user has not
 * reached yet wait until they scroll into view. Static under reduced-motion and print.
 */
export const Reveal: React.FunctionComponent<{ children: React.ReactNode; id?: string }> = (props) => {
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const node = ref.current;
        if (!node || typeof IntersectionObserver === "undefined") {
            return;
        }
        const items = Array.from(node.querySelectorAll<HTMLElement>(ITEM_SELECTOR));
        items.forEach((item) => item.classList.add("reveal-item"));

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .map((entry) => entry.target as HTMLElement);
                visible.forEach((item, index) => {
                    item.style.transitionDelay = `${Math.min(index * STAGGER_MS, MAX_DELAY_MS)}ms`;
                    item.classList.add("reveal-visible");
                    observer.unobserve(item);
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
        );

        // Two frames so the hidden state paints first and the transition runs on load.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                items.forEach((item) => {
                    if (item.isConnected) {
                        observer.observe(item);
                    }
                });
            });
        });
        return () => observer.disconnect();
    }, []);

    return (
        <div className="reveal-group" id={props.id} ref={ref}>
            {props.children}
        </div>
    );
};

export default Reveal;
