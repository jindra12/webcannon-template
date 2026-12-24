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
    it("uses mobile assets, quote lists, and cherry edge spacing", async () => {
        cy.viewport(390, 844);
        await mountAt();

        cy.get('[class*="heroBackground"]').should(($background) => {
            expect(getComputedStyle($background[0]).backgroundImage).to.contain("background-640.webp");
        });
        cy.get('[class*="quoteCarousel"]').should("not.be.visible");
        cy.get('[class*="mobileQuoteList"]').should("be.visible").and(($list) => {
            expect(getComputedStyle($list[0]).fontSize).to.equal("24px");
        });
        cy.get('section[class*="hero"]').should(($hero) => {
            expect(getComputedStyle($hero[0], "::before").left).to.equal("4px");
            expect(getComputedStyle($hero[0], "::after").right).to.equal("4px");
        });
    });

    it("links e-mail and social profiles in Aspirations and the footer", async () => {
        await mountAt();

        cy.get('#aspirations a[href="mailto:hans.heinrich.appetite@gmail.com"]').should("have.text", "e-mail");
        cy.get('#aspirations a[href="https://x.com/hansheinrichapp"]').should("have.text", "X");
        cy.get('#aspirations a[href="https://www.reddit.com/user/Hans_Heinrich_App/"]').should("have.text", "Reddit");
        cy.get("footer a[href='https://x.com/hansheinrichapp']").should("exist");
        cy.get("footer a[href='https://www.reddit.com/user/Hans_Heinrich_App/']").should("exist");
    });

    it("right-aligns attributions and removes final card backgrounds", async () => {
        await mountAt();

        cy.get('[class*="signature"]').each(($signature) => {
            expect(getComputedStyle($signature[0]).textAlign).to.equal("right");
        });
        cy.get('[class*="quoteChapter"]').first().should(($chapter) => {
            expect(getComputedStyle($chapter[0]).textAlign).to.equal("right");
        });
        cy.get("blockquote footer").first().should(($chapter) => {
            const style = getComputedStyle($chapter[0]);
            expect(style.textAlign).to.equal("right");
            expect(style.bottom).to.equal("20px");
        });
        cy.get("blockquote").first().should(($card) => {
            const style = getComputedStyle($card[0]);
            const background = getComputedStyle($card[0], "::before");
            expect(style.backdropFilter).to.equal("none");
            expect(background.display).to.equal("none");
        });
    });

    it("spaces the theme toggle from Buy now", async () => {
        await mountAt();

        cy.get('[class*="headerActions"]').should(($actions) => {
            expect(getComputedStyle($actions[0]).gap).to.equal("12px");
        });
    });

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

    it("renders zoomed carousel arrows away from the text", async () => {
        await mountAt();

        cy.get(".slick-arrow").first().should(($arrow) => {
            const style = getComputedStyle($arrow[0]);
            expect(style.width).to.equal("96px");
            expect(style.height).to.equal("96px");
            expect(style.zoom).to.equal("3");
            expect(style.left).to.equal("-40px");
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
            expect(style.filter).to.equal("brightness(1.38)");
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

    it("enlarges the desktop leek", async () => {
        cy.viewport(1280, 900);
        await mountAt();

        cy.get('[class*="bannerImage"]').should(($image) => {
            const style = getComputedStyle($image[0]);
            expect(parseFloat(style.width)).to.equal(1100);
            expect(parseFloat(style.height)).to.equal(440);
        });
    });

    it("layers hero letters above cherries with light-mode outlines", async () => {
        cy.viewport(1280, 900);
        await mountAt();

        cy.get("h1").should(($title) => {
            expect(getComputedStyle($title[0]).zIndex).to.equal("1000");
        });
        cy.get("h1 .animated-letter").first().should(($letter) => {
            expect(getComputedStyle($letter[0]).textShadow).not.to.equal("none");
        });
    });

    it("keeps Aspirations links inline", async () => {
        await mountAt();

        cy.get("#aspirations a").each(($link) => {
            expect(getComputedStyle($link[0]).display).to.equal("inline");
        });
    });

    it("renders footer links as a vertical navigation list", async () => {
        await mountAt();

        cy.get("footer nav ul").should(($list) => {
            const style = getComputedStyle($list[0]);
            expect(style.flexDirection).to.equal("column");
            expect(style.flexWrap).to.equal("nowrap");
        });
    });

    it("uses the Amazon smile for Kindle", async () => {
        await mountAt();

        cy.contains("GET ON KINDLE").find(".amazon-smile").should("exist");
    });

    it("shares the Google button mechanism across all buy and social buttons", async () => {
        await mountAt();

        cy.get('[class*="buyButtons"] a').should("have.length", 4).each(($button) => {
            expect(Array.from($button[0].classList).some((name) => name.includes("buyButton"))).to.equal(true);
        });
    });

    it("uses the requested vertical footer link labels", async () => {
        await mountAt();

        cy.get("footer nav a").then(($links) => {
            expect($links.map((_, link) => link.textContent).get()).to.deep.equal([
                "Get On Kindle",
                "Get On Google Books",
                "E-mail me",
                "Visit me on X",
                "Visit me on Reddit",
            ]);
        });
    });
});
