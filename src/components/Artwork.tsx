import * as React from "react";

type ArtworkProps = {
    name: "bowl" | "cherries" | "leek" | "papaya" | "peach";
    className?: string;
    eager?: boolean;
};

const dimensions = {
    bowl: [3557, 3597],
    cherries: [4511, 3724],
    leek: [1920, 1440],
    papaya: [1920, 2560],
    peach: [1920, 1440],
};

export const Artwork: React.FunctionComponent<ArtworkProps> = (props) => {
    const [width, height] = dimensions[props.name];

    return (
        <picture aria-hidden="true" className={props.className}>
            <source
                media="(min-width: 1024px)"
                srcSet={`/images/appetite/${props.name}-1920.webp 1920w`}
                type="image/webp"
            />
            <source
                media="(min-width: 640px)"
                srcSet={`/images/appetite/${props.name}-1024.webp 1024w`}
                type="image/webp"
            />
            <img
                alt=""
                decoding="async"
                fetchPriority={props.eager ? "high" : "auto"}
                height={height}
                loading={props.eager ? "eager" : "lazy"}
                src={`/images/appetite/${props.name}-640.webp`}
                width={width}
            />
        </picture>
    );
};
