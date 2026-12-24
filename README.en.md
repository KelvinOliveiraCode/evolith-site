# Evolith, the native habitat for frontier agents

**English** · [Português do Brasil](README.md)

Presentation site for Evolith, an adaptive harness project for AI agents. A single bilingual page, English first with Portuguese in the toggle. Dark theme as the main identity, light theme as an adaptation. Works on desktop and mobile.

## Visit

Published at: https://evolith-roan.vercel.app

To run it locally:

~~~bash
npm install
npm run dev
# http://localhost:3000
~~~

## What is inside

| Section | Description |
| --- | --- |
| Opening | Evolith introduced with the official logo, the preview planned for January and February 2027, and the invitation to follow along. |
| Manifesto | Four lines on the problem: models got strong, the workspace beneath them did not keep up. |
| Ambitious work | Four domains of use, from daily tasks to large projects in software, robotics and scientific research. |
| Model spectrum | A slider showing how Evolith treats everything from the largest models to smaller and open ones. |
| Native at the core, open at the edges | A diagram of what comes built in and how it connects to the tools people already use. |
| Pillars | Memory, coordination, safety and evolution, each with its own strata diagram. |
| Development note | A mention of the Rust development and the experimental Blood version in parallel. |
| FAQ | Four direct answers in both languages. |
| Closing | Final invitation, author credit and clickable contacts. |

Copy for both languages lives in `src/data/content.ts`. The Portuguese was revised as original writing, not as a translation of the English.

## Visual identity

Eclipse Carmesim direction, chosen by the author in Google Flow. The official logo is the bone disc cut into strata that extend beyond the circle, with a thin crimson band slightly above center. Illustrations are diagrammatic and drawn, with no photorealism.

| Color | Use |
| --- | --- |
| Plum black `#120A10` | Main dark theme background |
| Deep crimson `#8E2233` | Single accent, logo band and highlights |
| Rosy gray `#B9A7AC` | Secondary text |
| Bone `#EDE6DA` | Main text and logo planes |

No lines separate the sections. Division comes from space, color and the strata in the artwork.

## Stack

React 19, TypeScript and Vite, with Tailwind CSS 4. Custom scroll animation, no motion library. Contact icons are SVG drawn in code. Deployed on Vercel from the `dist` folder, as set in `vercel.json`.

## Checks

~~~bash
npm run lint
npm run build
~~~

Type checking runs through `tsc --noEmit`. Content and logic tests live in `src/data/content.test.ts` and `src/utils/logic.test.ts`.

## Structure

~~~text
.
├── index.html               page entry and metadata
├── public/                  files served as they are
├── src/
│   ├── App.tsx              section assembly
│   ├── components/          opening, manifesto, domains, spectrum, pillars, FAQ and footer
│   ├── config/brand.ts      official logo and colors in a single place
│   ├── data/content.ts      English and Portuguese copy
│   ├── hooks/               scroll and motion hooks
│   ├── utils/               logic and tests
│   ├── index.css            styles and themes
│   └── main.tsx             entry point
├── vercel.json              deploy configuration
└── vite.config.ts
~~~

## License and author

This repository has no license file. The code is public for reading and reference.

Created by Kelvin Oliveira.

[LinkedIn](https://www.linkedin.com/in/kelvin-oliveira-code) · [GitHub](https://github.com/KelvinOliveiraCode) · [X](https://x.com/KelvinOlidev) · kelvinrebelosw@gmail.com
