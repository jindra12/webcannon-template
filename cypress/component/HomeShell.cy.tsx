import * as React from "react";
import { act } from "react-dom/test-utils";

import { createRoot, Root } from "react-dom/client";
import { AntProvider } from "../../src/components/AntProvider";
import Main from "../../src/Main";

// cypress/react's legacy mount throws on React.lazy suspension during the
// synchronous initial render, so the spec drives a concurrent root itself.
// No MemoryRouter here: Main owns its own BrowserRouter since the prod fix.
const mountAt = async (): Promise<Root> => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    let root: Root | undefined;

    await act(async () => {
        root = createRoot(container);
    });
    await act(async () => {
        root?.render(
            <AntProvider>
                <Main />
            </AntProvider>,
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

describe("Appetite home shell", () => {
    beforeEach(() => {
        localStorage.removeItem("hansheinrich-theme");
    });

    it("renders semantic landmarks, navigation, and purchase sections", async () => {
        await mountAt();

        cy.get("header").should("exist");
        cy.get("main").should("exist");
        cy.get("footer").should("exist");
        cy.findByRole("navigation", { name: "Main navigation" }).should("exist");
        cy.findByRole("heading", { name: "APPETITE", level: 1 }).should("exist");
        cy.findByRole("heading", { name: "Cautionary tales" }).should("exist");
        cy.findByRole("heading", { name: "Bot criticism" }).should("exist");
        cy.findByRole("heading", { name: "Aspirations" }).should("exist");
        cy.get('a[href="#"]').should("have.length.at.least", 2);
        cy.contains("Apple").should("not.exist");
    });

    it("hides decorative pictures and icons and defaults to light mode", async () => {
        await mountAt();

        cy.get("html").should("have.attr", "data-theme", "light");
        cy.get("picture").each(($picture) => {
            expect($picture.attr("aria-hidden")).to.equal("true");
        });
        cy.get("svg").each(($icon) => {
            expect($icon.attr("aria-hidden")).to.equal("true");
        });
        cy.findByRole("button", { name: "Switch to dark mode" }).click();
        cy.get("html").should("have.attr", "data-theme", "dark");
    });
});
