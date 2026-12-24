import * as React from "react";
import { act } from "react-dom/test-utils";

import { createRoot, Root } from "react-dom/client";
import { AntProvider } from "../../src/components/AntProvider";
import Main from "../../src/Main";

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

describe("Appetite visual requirements", () => {
    it("centers the Google Books button label", async () => {
        await mountAt();

        cy.contains("GET ON GOOGLE BOOKS").should(($label) => {
            expect(getComputedStyle($label[0]).textAlign).to.equal("center");
        });
    });

    it("matches section blur and has a sharp header border", async () => {
        await mountAt();

        cy.get("header").should(($header) => {
            const style = getComputedStyle($header[0]);
            const background = getComputedStyle($header[0], "::before");
            expect(style.backdropFilter).to.equal("blur(20px)");
            expect(style.borderBottomWidth).to.equal("4px");
            expect(style.clipPath).to.equal("inset(0)");
            expect(background.filter).to.contain("blur(8px)");
        });
    });

    it("has no extra vertical space after the footer", async () => {
        cy.viewport(1280, 900);
        await mountAt();

        cy.get("footer").should(($footer) => {
            const footerBottom = $footer[0].getBoundingClientRect().bottom + window.scrollY;
            expect(document.documentElement.scrollHeight).to.be.closeTo(footerBottom, 2);
        });
    });

    it("renders enlarged cherries on desktop and mobile", async () => {
        cy.viewport(1280, 900);
        await mountAt();

        cy.get('section[class*="hero"]').should(($hero) => {
            const style = getComputedStyle($hero[0], "::before");
            expect(parseFloat(style.width)).to.be.greaterThan(300);
        });
        cy.viewport(390, 844);
        cy.get('section[class*="hero"]').should(($hero) => {
            const style = getComputedStyle($hero[0], "::before");
            expect(parseFloat(style.width)).to.be.greaterThan(130);
        });
    });

    it("renders large carousel arrows", async () => {
        await mountAt();

        cy.get(".slick-arrow").first().should(($arrow) => {
            const style = getComputedStyle($arrow[0]);
            expect(style.width).to.equal("96px");
            expect(style.height).to.equal("96px");
        });
    });

    it("runs the letter entrance animation", async () => {
        await mountAt();

        cy.get(".animated-letter").first().should(($letter) => {
            const style = getComputedStyle($letter[0]);
            expect(style.animationName).to.equal("letter-in");
            expect(style.animationDuration).not.to.equal("0s");
        });
    });

    it("brightens the hero background with a filter and no blur", async () => {
        await mountAt();

        cy.get('[class*="heroBackground"]').should(($background) => {
            const style = getComputedStyle($background[0]);
            expect(style.filter).to.equal("brightness(1.25)");
            expect(style.backgroundImage).to.contain("background-1920.webp");
        });
    });

    it("paints the textured footer background inside clipped bounds", async () => {
        await mountAt();

        cy.get("footer").should(($footer) => {
            const style = getComputedStyle($footer[0]);
            const background = getComputedStyle($footer[0], "::before");
            expect(style.backgroundColor).to.equal("rgb(43, 28, 22)");
            expect(style.overflow).to.equal("clip");
            expect(style.clipPath).to.equal("inset(0)");
            expect(background.backgroundImage).to.contain("background-1920.webp");
            expect(background.filter).to.contain("blur(8px)");
            expect(background.zIndex).to.equal("0");
        });
    });
});
