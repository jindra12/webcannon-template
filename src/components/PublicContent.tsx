import * as React from "react";

import { Typography } from "antd";

import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, GITHUB_URL, LINKEDIN_URL, NPM_URL } from "../constants";

/**
 * Real, visible SSR HTML for crawlers and AI readers until hydration replaces it with the
 * interactive app. Doubles as the print/PDF resume.
 */
type PublicContentProps = { announcement?: { title: string; content: string } | null };

export const PublicContent: React.FunctionComponent<PublicContentProps> = (props) => {
    return (
        <div className="public-content">
            {props.announcement ? (
                <>
                    <Typography.Title level={1}>{props.announcement.title}</Typography.Title>
                    <Typography.Paragraph>{props.announcement.content}</Typography.Paragraph>
                </>
            ) : null}
            <Typography.Title level={1}>Jan Jindráček, Senior Frontend & Full-stack Developer</Typography.Title>
            <Typography.Paragraph>
                Prague, Czechia · {CONTACT_EMAIL} · {CONTACT_PHONE_DISPLAY} · born 6 July 1996 ·{" "}
                <a href={LINKEDIN_URL}>LinkedIn</a> · <a href={GITHUB_URL}>GitHub</a> · <a href={NPM_URL}>npm</a>
            </Typography.Paragraph>
            <Typography.Paragraph>
                Senior web developer based in Prague, independent since 17 August 2015. Master&rsquo;s degree from CTU
                Prague (FIT). Focuses on reliable, accessible digital tools and explains technical things in plain
                language. Czech (native), English (fluent working). Prefers remote work.
            </Typography.Paragraph>
            <Typography.Title level={3}>Experience</Typography.Title>
            <Typography.Paragraph>
                Dec 2022 – present: Senior Frontend Developer, VZP ČR (TypeScript, React.js; MojeVZP, VZPPoint). Jun
                2018 – Dec 2022: Full-stack Developer, VZP ČR (Redux.js, FE/BE). Oct 2024 – Oct 2025: Software Engineer
                (contract), Liberland (PolkadotJS, Ant Design, React, Ethereum, Thirdweb; blockchain.liberland.org,
                NSwap). 2023: IT contractor, Czech Pirate Party technical team (Django backend and frontend;
                majak.pirati.cz). Since 17 Aug 2015: independent software developer (OSVČ).
            </Typography.Paragraph>
            <Typography.Title level={3}>Education</Typography.Title>
            <Typography.Paragraph>
                Czech Technical University in Prague: Master&rsquo;s 2021 (thesis grew into JonScript, a programming
                language I designed) and Bachelor&rsquo;s 2019.
            </Typography.Paragraph>
            <Typography.Title level={3}>Public work</Typography.Title>
            <Typography.Paragraph>
                Since 2015: 3,200+ public commits and 177 pull requests, including 62 updates to the web app of
                Liberland, a self-declared virtual micro-nation where citizens used the site for real governance.
                npm tools reused weekly: throw-expression (5,880 downloads last week) and react-rss. Designer of the
                JonScript programming language.
            </Typography.Paragraph>
            <Typography.Title level={3}>The agent rig</Typography.Title>
            <Typography.Paragraph>
                Private AI infrastructure (&ldquo;Oracle of Prague&rdquo;) on bare metal in Prague: AMD ROCm GPU plus
                128 GB RAM, llama-swap inference router with Qwen-family models up to 512K context, CPU specialists for
                research synthesis and translation, ComfyUI image/video lane, local RAG grounding, autonomous workers,
                and the webcannon-template turnkey site pipeline. Privacy-first: nothing leaves the box unless the
                client needs it; your code never becomes third-party training data. No subscription costs. Hire Jan,
                hire the machine too.
            </Typography.Paragraph>
            <Typography.Title level={3}>Working with me</Typography.Title>
            <Typography.Paragraph>
                Prefers remote work. Range for contract projects: 1,100–1,400 CZK per hour. Also open to smaller
                specialized tasks and open-source collaboration. Contact:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, tel {CONTACT_PHONE_DISPLAY}.
            </Typography.Paragraph>
        </div>
    );
};

export default PublicContent;
