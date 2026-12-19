import * as React from "react";

const ITEM_SELECTOR = "h1, h2, h3, p, .ant-list-item, .ant-timeline-item, ol";
const STAGGER_MS = 110;
const MAX_DELAY_MS = 660;

/**
 * Per-block entrance reveal: above-the-fold blocks appear line by line right after
 * mount (small stagger); blocks further down wait until they scroll into view.
 * Static under prefers-reduced-motion and in print (see index.scss).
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

        const revealNow = (container: HTMLElement) => {
            const batch = Array.from(
                container.querySelectorAll<HTMLElement>(".reveal-item:not(.reveal-visible)"),
            );
            batch.forEach((item, index) => {
                item.style.transitionDelay = `${Math.min(index * STAGGER_MS, MAX_DELAY_MS)}ms`;
                item.classList.add("reveal-visible");
            });
        };

        // First paint stays hidden one frame so the transition actually runs on load.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (!node.isConnected) {
                    return;
                }
                const rect = node.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.98) {
                    revealNow(node);
                }
            });
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }
                    revealNow(entry.target as HTMLElement);
                    observer.unobserve(entry.target as HTMLElement);
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="reveal-group" id={props.id} ref={ref}>
            {props.children}
        </div>
    );
};

export default Reveal;
