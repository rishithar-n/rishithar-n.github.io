# Senior AI Engineer Portfolio

Recruiter-facing portfolio for Rishitha Reddy Naini, focused on evaluated RAG,
governed agentic systems, document intelligence, and production AI delivery.

## Privacy boundary

This site is generated from the sanitized sources in `../profile/`. It contains
no employer or client names, employment dates, internal system names,
proprietary artifacts, or confidential resume content. Project demonstrations
use synthetic or public data, and their maturity is labeled explicitly.

## Local development

```bash
npm install
npm run dev
npm test
```

The site uses vinext and the Sites runtime. `npm test` runs the deployment build
and verifies the rendered recruiter narrative, project set, and key accessibility
safeguards.

## Content model

- `app/Portfolio.tsx`: recruiter narrative, project data, and interactions
- `app/globals.css`: responsive Signal Ledger visual system
- `public/og.png`: social sharing preview
- `tests/rendered-html.test.mjs`: rendered output and safeguard checks

Publishing requires an explicit privacy review and approval.
