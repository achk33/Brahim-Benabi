# BRAHIM BENABI

Multilingual portfolio for a professional driver and fleet manager, available in French, English, and Arabic.

Built with Remix, React, Three.js, and Framer Motion. This project adapts the open-source portfolio by [Hamish Williams](https://github.com/HamishMW/portfolio); see [LICENSE](./LICENSE) for the original MIT license and copyright notice.

## Requirements

- Node.js 19.9.0 or higher
- npm 9.6.3 or higher

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create a local `.dev.vars` file from `.dev.vars.example` only if you need to configure Cloudflare development variables.

## Build and deployment

Create a production build:

```bash
npm run build
```

The project is configured for Cloudflare Pages. Deploy with `npm run deploy` after configuring the required Cloudflare account and project.
