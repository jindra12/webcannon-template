import * as React from "react";

import { AboutMe } from "./AboutMe";
import { AgentSection } from "./AgentSection";
import { BuildNote } from "./BuildNote";
import { ContactRow } from "./ContactRow";
import { Hero } from "./Hero";
import { Highlights } from "./Highlights";
import { WorkingWithMe } from "./WorkingWithMe";

const Home: React.FunctionComponent = () => {
    return (
        <>
            <Hero />
            <main>
                <AboutMe />
                <Highlights />
                <AgentSection />
                <WorkingWithMe />
                <BuildNote />
                <ContactRow />
            </main>
        </>
    );
};

export default Home;
