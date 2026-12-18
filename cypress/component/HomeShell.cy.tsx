import * as React from "react";
import { act } from "react-dom/test-utils";

import { createRoot, Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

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
                <Main />
            </MemoryRouter>,
        );
    });
    await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
    });

    return root as Root;
};

const unmountAll = async () => {
    await act(async () => {
        document.body.querySelectorAll("div").forEach((node) => node.remove());
    });
};

describe("Home shell", () => {
    it("renders the interactive homepage shell and navigates to /about", async () => {
        // Warm the lazy route chunks first so the later in-test navigation never
        // suspends inside a discrete (synchronous) click event.
        await mountAt("/about");
        cy.findByRole("heading", { name: "About" }).should("be.visible");
        await unmountAll();

        await mountAt("/");
        cy.findByRole("heading", { name: "Webcannon Site" }).should("be.visible");

        cy.findByRole("link", { name: "Learn more about this site" }).click();
        cy.findByRole("heading", { name: "About" }).should("be.visible");
        cy.findByRole("heading", { name: "Webcannon Site" }).should("not.exist");
    });
});
