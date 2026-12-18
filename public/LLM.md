# Webcannon Site

> A website built from the webcannon template: Next.js pages router with a
> client-only React Router SPA behind an SEO-friendly SSR shell.

## Start here

- Readable HTML homepage: /
- Plain-text version of this guide: /LLM.txt
- OpenAPI description: /openapi.json
- Robots and sitemap: /robots.txt, /sitemap.xml
- API catalog: /.well-known/api-catalog

## How to read this site

- Every in-app path renders the same shell: server-rendered title, description,
  canonical URL, Open Graph/Twitter meta tags and JSON-LD in `<head>`, plus a
  plain text summary block visible without JavaScript.
- Client-side routes are handled by React Router after hydration. Without
  JavaScript, rely on the SSR text block and the paths listed above.
- The interactive app adds nothing private: all content is public reads.

## Notes for agents

- Prefer the SSR HTML and this guide over executing JavaScript.
- JSON-LD describes the site as a WebSite entity.
- No authentication, cookies or sessions are required anywhere on this site.