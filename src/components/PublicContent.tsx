import * as React from "react";

import { Typography } from "antd";

import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, GITHUB_URL, LINKEDIN_URL, NPM_URL } from "../constants";

/**
 * Real, visible SSR HTML for crawlers and AI readers until hydration replaces it with the
 * interactive app. Doubles as the print/PDF resume.
 */
export const PublicContent: React.FunctionComponent = () => {
    return (
        <div className="public-content">
            <Typography.Title level={1}>Jan Jindráček, Senior Frontend & Full-stack Developer</Typography.Title>
            <Typography.Paragraph>
                Prague, Czechia · {CONTACT_EMAIL} · {CONTACT_PHONE_DISPLAY} · born 6 July 1996 ·{" "}
                <a href={LINKEDIN_URL}>LinkedIn</a> · <a href={GITHUB_URL}>GitHub</a> · <a href={NPM_URL}>npm</a>
            </Typography.Paragraph>
            <Typography.Paragraph>
                Software developer focused on web applications, developer experience and pragmatic delivery.
                TypeScript/React across the full stack, plus Python (Django), C#, .NET Core and Payload CMS. Independent
                since 17 August 2015. Czech (native), English (fluent working). Works remotely/WFH with his private AI
                engineering rig: you effectively hire a force multiplier.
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
                ČVUT FIT, Ing. 2021: usability improvements to JavaScript/ECMAScript (JonScript). ČVUT FIT, Bc. 2019:
                pattern matching in C11.
            </Typography.Paragraph>
            <Typography.Title level={3}>Public work</Typography.Title>
            <Typography.Paragraph>
                177 pull requests authored incl. 62 to liberland_frontend; 3,200+ commits (github.com/jindra12, active
                since Sep 2015). npm packages: throw-expression (~5,700 downloads/week, zero-dependency TypeScript
                implementation of the TC39 throw-expressions proposal: Throw, throwIfNull, throwIfUndefined,
                throwIfFalsy with clean stack traces) and react-rss (~440 downloads/week, dependency-free RSS renderer
                HOC). Author of JonScript, a prototypal-inheritance language transpiled to TypeScript.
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
                Remote/WFH preferred. Rate ~1,100 CZK/hour (≈175–180k CZK/month invoiced as OSVČ, ≈136k CZK/month net
                equivalent after taxes and insurance, real-expense route). Also open to free open-source collaboration
                and smaller side work. Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, tel{" "}
                {CONTACT_PHONE_DISPLAY}.
            </Typography.Paragraph>
        </div>
    );
};

export default PublicContent;
