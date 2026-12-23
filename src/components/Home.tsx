import * as React from "react";

import { GlobalOutlined, ShoppingOutlined } from "@ant-design/icons";
import { Carousel } from "antd";

import { AnimatedText } from "./AnimatedText";
import styles from "./appetite.module.scss";
import { Artwork } from "./Artwork";
import { SocialIcon } from "./SocialIcon";

const firstQuotes = [
    { text: "You made me feel safe.", chapter: "The Entrepreneur" },
    { text: "Fear of commitment. With Tom, it’s rats.", chapter: "The Sentenced" },
    { text: "An apology letter littered with em-dashes is the perfect way to tell someone to go fuck themselves.", chapter: "The Penitent" },
];

const secondQuotes = [
    { text: "I’m a whore. We’re finally alike.", chapter: "The Healer" },
    { text: "I have a son, and a husband, and you, and Paula, and a business. This is my life, warts and all.", chapter: "The Supplier" },
    { text: "Do you think you can buy consent? Yes, it’s called having a job.", chapter: "The Bride" },
];

const cautionaryQuotes = [
    { text: "I’m glad you’re using a pen name… Nobody needs to know what you look like.", by: "My wife" },
    { text: "I don’t know if you’re having too much sex, or too little.", by: "My mother" },
    { text: "There’s not enough holy water in the ocean Jesus walked on to wash this off.", by: "My best man" },
    { text: "You are very misogynistic for a man who’s married.", by: "My best man" },
    { text: "You made me into the prostitute.", by: "My wife" },
    { text: "You should write something funny, like a comedy.", by: "My coworker" },
];

const review = "Appetite is a deadpan, explicit political satire where sex work, labor, housing, journalism, and revolution become administrative processes. Its interlocking characters combine sharp monologues with economic and emotional precarity. Occasionally repetitive, but its institutional absurdity is consistently vivid and surprisingly humane.";

const reactions = [
    "Fascinating journey! The org chart is immaculate, but somehow housing, pandemic response, and monarchy still report to you.",
    "Disruptive, candid, and refreshingly transparent about unit economics. Would attend more orgies and submit fewer forms.",
    "Excellent stakeholder alignment, especially spousal. Could have used a clearer roadmap, though.",
];

const cardQuotes = [
    { text: "Bodyguard in a brothel is basically a pimp in a bank’s eyes.", chapter: "The Madam" },
    { text: "I have a son, and a husband, and you, and Paula, and a business. This is my life, warts and all.", chapter: "The Supplier" },
    { text: "“Kill me,” Tom imitated Joachim’s pleas.", chapter: "The Friend" },
    { text: "The animals who put people in handcuffs for reading the wrong thing are the real terrorists.", chapter: "The Hero" },
];

const quoteCarousel = (quotes: typeof firstQuotes) => (
    <Carousel arrows autoplay autoplaySpeed={6000} className={styles.quoteCarousel} dots={false}>
        {quotes.map((quote) => (
            <div className={styles.quoteSlide} key={quote.chapter}>
                <AnimatedText text={`“${quote.text}”`} />
                <span className={styles.quoteChapter}>— {quote.chapter}</span>
            </div>
        ))}
    </Carousel>
);

const Home: React.FunctionComponent = () => {
    return (
        <>
            <section className={styles.hero} aria-labelledby="appetite-title">
                <img
                    alt=""
                    aria-hidden="true"
                    className={styles.cherries}
                    decoding="async"
                    fetchPriority="high"
                    height={3724}
                    src="/images/appetite/cherries-640.webp"
                    width={4511}
                />
                <div>
                    <AnimatedText as="h1" className={styles.heroTitle} id="appetite-title" text="APPETITE" />
                    <AnimatedText as="p" className={styles.heroAuthor} text={"by\nHANS HEINRICH"} />
                </div>
                <img
                    alt=""
                    aria-hidden="true"
                    className={styles.cherries}
                    decoding="async"
                    fetchPriority="high"
                    height={3724}
                    src="/images/appetite/cherries-640.webp"
                    width={4511}
                />
            </section>
            <section className={styles.buySection} id="buy" aria-labelledby="buy-title">
                <h2 className={styles.srOnly} id="buy-title">Buy Appetite</h2>
                <div className={styles.buyButtons}>
                    <a className={styles.buyButton} href="#"><ShoppingOutlined aria-hidden="true" />GET ON KINDLE</a>
                    <Artwork className={styles.peach} name="peach" />
                    <a className={styles.buyButton} href="#"><GlobalOutlined aria-hidden="true" />GET ON GOOGLE BOOKS</a>
                </div>
            </section>
            <section className={`${styles.section} ${styles.socialSection}`} aria-labelledby="social-title">
                <h2 className={styles.srOnly} id="social-title">Visit Hans Heinrich</h2>
                <div className={styles.socialButtons}>
                    <a className={`${styles.socialButton} ${styles.xButton}`} href="https://x.com/hansheinrichapp">
                        <SocialIcon name="x" />Visit my X
                    </a>
                    <Artwork className={styles.socialPapaya} name="papaya" />
                    <a className={styles.socialButton} href="https://www.reddit.com/user/Hans_Heinrich_App/">
                        <SocialIcon name="reddit" />Visit my reddit
                    </a>
                </div>
            </section>
            <section className={styles.section} id="cautionary-tales" aria-labelledby="cautionary-title">
                <AnimatedText as="h2" className={styles.sectionTitle} id="cautionary-title" text="Cautionary tales" />
                <ul className={styles.quoteList}>
                    {cautionaryQuotes.map((quote) => (
                        <li key={quote.text}>
                            <AnimatedText text={`“${quote.text}”`} />
                            <span className={styles.quoteAttribution}>— {quote.by}</span>
                        </li>
                    ))}
                </ul>
            </section>
            <section aria-labelledby="acknowledgements-title" className={styles.leekSection}>
                <h2 className={styles.srOnly} id="acknowledgements-title">Acknowledgements</h2>
                <Artwork className={styles.bannerImage} name="leek" />
            </section>
            <section aria-labelledby="featured-quotes-title" className={styles.section}>
                <h2 className={styles.srOnly} id="featured-quotes-title">Featured quotes</h2>
                {quoteCarousel(firstQuotes)}
            </section>
            <section className={styles.section} id="bot-criticism" aria-labelledby="bot-title">
                <AnimatedText as="h2" className={styles.sectionTitle} id="bot-title" text="Bot criticism" />
                <div className={styles.reviewLayout}>
                    <Artwork className={styles.reviewImage} name="papaya" />
                    <div>
                        <AnimatedText className={styles.review} text={`“${review}”`} />
                        <span className={styles.signature}>— Mistral 5 Nano</span>
                    </div>
                </div>
                {reactions.map((reaction) => (
                    <div key={reaction}>
                        <AnimatedText text={`“${reaction}”`} />
                        <span className={styles.signature}>— Mistral 5 Nano</span>
                    </div>
                ))}
            </section>
            <section aria-labelledby="more-quotes-title" className={styles.section}>
                <h2 className={styles.srOnly} id="more-quotes-title">More quotes</h2>
                {quoteCarousel(secondQuotes)}
            </section>
            <section className={styles.section} id="aspirations" aria-labelledby="aspirations-title">
                <AnimatedText as="h2" className={styles.sectionTitle} id="aspirations-title" text="Aspirations" />
                <AnimatedText
                    text="I'm giving out free interviews and book copies to any fan who can get anyone famous to either read my book, or at least take a picture with it. Send proof by email."
                />
                <a href="mailto:hans.heinrich.appetite@gmail.com">hans.heinrich.appetite@gmail.com</a>
                <p>— Hans Heinrich</p>
            </section>
            <section aria-labelledby="reader-quotes-title" className={styles.section}>
                <h2 className={styles.srOnly} id="reader-quotes-title">Reader quotes</h2>
                <div className={styles.quoteCards}>
                    {cardQuotes.map((quote) => (
                        <blockquote className={styles.quoteCard} key={quote.text}>
                            <AnimatedText text={`“${quote.text}”`} />
                            <footer>— {quote.chapter}</footer>
                        </blockquote>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;
