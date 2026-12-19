import * as React from "react";

import { Typography } from "antd";

import { HERO_TAGLINE, PERSON_NAME } from "../constants";

import styles from "./Hero.module.scss";
import { LeafAccent } from "./LeafAccent";

export const Hero: React.FunctionComponent = () => {
    return (
        <header className={styles.hero}>
            <picture>
                <source
                    media="(min-width: 1920px)"
                    sizes="100vw"
                    srcSet="/images/hero-1920.webp 1920w, /images/hero-2560.webp 2560w"
                    type="image/webp"
                />
                <source
                    media="(min-width: 1024px)"
                    sizes="100vw"
                    srcSet="/images/hero-1024.webp 1024w, /images/hero-1920.webp 1920w"
                    type="image/webp"
                />
                <source
                    media="(min-width: 640px)"
                    sizes="100vw"
                    srcSet="/images/hero-1024.webp 1024w"
                    type="image/webp"
                />
                <img
                    alt="Sunlight filtering through green leaves."
                    className={styles.heroImage}
                    decoding="async"
                    fetchPriority="high"
                    height={1536}
                    src="/images/hero-mobile.webp"
                    srcSet="/images/hero-mobile.webp 640w, /images/hero-1024.webp 1024w, /images/hero-1920.webp 1920w, /images/hero-2560.webp 2560w"
                    width={2560}
                />
            </picture>
            <div className={styles.overlay}>
                <Typography.Title className={styles.name} level={1}>
                    {PERSON_NAME}
                </Typography.Title>
                <Typography.Paragraph className={styles.tagline}>{HERO_TAGLINE}</Typography.Paragraph>
            </div>
            <LeafAccent className={styles.leaf} />
        </header>
    );
};

export default Hero;
