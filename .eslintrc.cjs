module.exports = {
    extends: ["react-app", "react-app/jest"],
    overrides: [
        {
            files: ["src/**/*.{ts,tsx}"],
            plugins: ["import"],
            rules: {
                "react/react-in-jsx-scope": "error",
                "import/newline-after-import": ["error", { count: 1 }],
                "import/order": [
                    "error",
                    {
                        groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
                        pathGroups: [
                            { pattern: "react", group: "external", position: "before" },
                            { pattern: "react-*", group: "external", position: "before" },
                            { pattern: "@*/react*", group: "external", position: "before" },
                        ],
                        pathGroupsExcludedImportTypes: [],
                        distinctGroup: true,
                        "newlines-between": "always",
                        alphabetize: { order: "asc", caseInsensitive: true },
                    },
                ],
                "max-len": [
                    "error",
                    { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true, ignoreRegExpLiterals: true },
                ],
                "no-restricted-syntax": [
                    "error",
                    {
                        selector: "ImportDeclaration[source.value='react'] ImportDefaultSpecifier",
                        message: 'Use `import * as React from "react";` in component files.',
                    },
                    {
                        selector: "ImportDeclaration[source.value='react'] ImportSpecifier",
                        message: "Use the `React` namespace instead of named imports from `react` in component files.",
                    },
                ],
                "import/no-default-export": "error",
                "testing-library/prefer-screen-queries": 0,
            },
        },
        {
            // Pages-router entry points and React.lazy targets need default exports.
            files: ["src/pages/**/*.tsx", "src/Main.tsx", "src/components/**/*.tsx", "src/**/*.d.ts"],
            rules: {
                "import/no-default-export": "off",
            },
        },
    ],
};