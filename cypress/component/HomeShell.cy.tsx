import * as React from "react";
import { act } from "react-dom/test-utils";

import { createRoot, Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { AntProvider } from "../../src/components/AntProvider";
import Main from "../../src/Main";

// cypress/react's legacy mount throws on React.lazy suspension during the
// synchronous initial render, so the spec drives a concurrent root itself.
const mountAt = async (path: string): Promise<Root> => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    let root: Root | undefined;

    await act(async () => {
        root = createRoot(container);
    });
    await act(async () => {
        root?.render(
            <MemoryRouter initialEntries={[path]}>
                <AntProvider>
                    <Main />
                </AntProvider>
            </MemoryRouter>,
        );
    });
    await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
    });

    return root as Root;
};

const settle = async () => {
    await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
    });
};

describe("Home shell", () => {
    beforeEach(() => {
        localStorage.removeItem("jan-jindracek-theme");
    });

    it("renders the portfolio shell with all sections and a working print action", async () => {
        await mountAt("/");

        cy.findByRole("heading", { name: "Jan Jindráček", level: 1 }).should("be.visible");
        cy.findByRole("heading", { name: /Here’s me/ }).should("be.visible");
        cy.findByRole("heading", { name: /Here’s my agent/ }).should("be.visible");
        cy.findByRole("link", { name: /jindra12\.underdark@gmail\.com/ }).should("exist");
        cy.findByRole("button", { name: "Download PDF" }).should("be.visible");

        cy.findByRole("heading", { name: "How this site is built" }).should("be.visible");
        cy.get('a[href="https://github.com/jindra12/webcannon-template/tree/rel/jan-jindracek"]').should("exist");

        cy.findByRole("button", { name: "Switch to dark mode" }).click();
        await settle();
        cy.get("html").should("have.attr", "data-theme", "dark");

        cy.findByRole("button", { name: "Switch to light mode" }).click();
        await settle();
        cy.get("html").should("have.attr", "data-theme", "light");
    });
});
