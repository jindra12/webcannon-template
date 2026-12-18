# webcannon-template

Generic website template derived from the Liberland marketplace frontend stack:
Next.js (pages router) + TypeScript strict + Ant Design v5 + SCSS modules, a
client-only React Router v7 SPA behind an SEO/agent-friendly SSR shell
(`AppHead` metadata, SSR `PublicContent` text, llms.txt/robots/OpenAPI/well-known
discovery endpoints), and Cypress component testing.

## Working on a new site

1. Branch from `main`: `git checkout -b rel/<site>`.
2. Develop **on the Contabo deployment box** (`~/webcannon-template` is the canonical
   checkout): `yarn install`, edit, `yarn lint`, `yarn build`.
3. Run Cypress component tests there only: `yarn test:ct:<name>` (never `cy.wait(number)`;
   always through `yarn cypress:run`). Builds and tests never run on the orchestration machine.
4. Set `REACT_APP_BASE_URL` in `.env` to the real origin, commit, push, deploy
   (`yarn build && yarn start` behind nginx; certbot for TLS).

See `AGENTS.md` for the full conventions (AntD-over-native, SCSS modules, component
style, Cypress discipline).