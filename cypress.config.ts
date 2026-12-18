import { defineConfig } from "cypress";
import fs from "fs";
import path from "path";

// The site expects an https origin like production; component tests run against this fixed base URL.
process.env.REACT_APP_BASE_URL = "https://webcannon.test";

export default defineConfig({
    video: true,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: false,
    numTestsKeptInMemory: 0,
    retries: {
        runMode: 1,
        openMode: 1,
    },
    screenshotsFolder: "cypress/artifacts/screenshots",
    videosFolder: "cypress/artifacts/videos",
    viewportWidth: 1200,
    viewportHeight: 1200,
    component: {
        devServer: {
            framework: "next",
            bundler: "webpack",
        },
        specPattern: "cypress/component/**/*.cy.tsx",
        supportFile: "cypress/support/component.ts",
        setupNodeEvents(on) {
            on("before:browser:launch", (browser, launchOptions) => {
                if (browser.name === "electron" || browser.family === "chromium") {
                    launchOptions.args.push("--no-sandbox");
                    launchOptions.args.push("--disable-setuid-sandbox");
                    launchOptions.args.push("--disable-dev-shm-usage");
                    launchOptions.args.push("--disable-gpu");
                    launchOptions.args.push("--disable-software-rasterizer");
                }

                return launchOptions;
            });

            on("after:spec", (_spec, results) => {
                const reportDir = path.resolve("cypress/artifacts/reports");
                fs.mkdirSync(reportDir, { recursive: true });

                const lines = [
                    `# ${_spec.name}`,
                    "",
                    `- Status: ${results.stats.failures > 0 ? "failed" : "passed"}`,
                    `- Tests: ${results.stats.tests}`,
                    `- Passes: ${results.stats.passes}`,
                    `- Failures: ${results.stats.failures}`,
                    `- Pending: ${results.stats.pending}`,
                    `- Duration: ${results.stats.duration ?? 0}ms`,
                    "",
                    "## Tests",
                    "",
                    ...results.tests.map((test) => {
                        const title = test.title.join(" > ");
                        const state = test.attempts[0]?.state || "unknown";
                        const error = test.displayError ? `\n  - Error: ${test.displayError}` : "";

                        return `- [${state}] ${title}${error}`;
                    }),
                    "",
                ];

                fs.writeFileSync(path.join(reportDir, `${_spec.relative.replace(/[\\/]/g, "__")}.md`), lines.join("\n"));
            });
        },
    },
});