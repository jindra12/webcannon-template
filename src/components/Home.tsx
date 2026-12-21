import * as React from "react";

import { AboutMe } from "./AboutMe";
import { Announcement } from "./Announcement";
import { AgentSection } from "./AgentSection";
import { BuildNote } from "./BuildNote";
import { ContactRow } from "./ContactRow";
import { Hero } from "./Hero";
import { Highlights } from "./Highlights";
import { Reveal } from "./Reveal";
import { WorkingWithMe } from "./WorkingWithMe";

const Home: React.FunctionComponent = () => {
    return (
        <>
            <Hero />
            <Announcement />
            <main>
                <Reveal><AboutMe /></Reveal>
                <Reveal><Highlights /></Reveal>
                <Reveal><AgentSection /></Reveal>
                <Reveal><WorkingWithMe /></Reveal>
                <Reveal><BuildNote /></Reveal>
                <Reveal><ContactRow /></Reveal>
            </main>
        </>
    );
};

export default Home;
