# Final project handover — Pohjanpiha Festival

Client: Pohjanpiha Festival, customer 3, Alavus, Finland.
Final return: 20 December 2026.
Website: https://linda7278.github.io/softautumn2026/
Repository: https://github.com/LINDA7278/softautumn2026

## Peer feedback and responses

The Moodle feedback supplied on 16 December contains one peer report, etfivczwcq, dated 13 December 2026. The peer reviewed the E4 version. The report's three findings are addressed below.

| Finding (peer severity / heuristic) | Decision and implementation | Commit references |
| --- | --- | --- |
| Ticket price and availability unclear (2 / 1) | Improved: clearly labelled ticket-information links from Home, React Programme and the retained vanilla listing lead to a dedicated Tickets section on About. It explains that prices and availability are not supplied and uses the API ticket URL only when it is a usable HTTP(S) URL rather than a known placeholder. Missing, invalid and failed ticket data have clear fallback messages. Actual prices, availability and a genuine seller cannot be supplied without client data. | [Home](https://github.com/LINDA7278/softautumn2026/commit/a285f109c4174bdb0de878a46840408e4512dcd1), [Tickets](https://github.com/LINDA7278/softautumn2026/commit/4e0a04aff93ec17263d57592995b7a1518e19133), [API link](https://github.com/LINDA7278/softautumn2026/commit/d1e085675b1d65ed4f102c98b68e8caba59f53e2), [Vanilla](https://github.com/LINDA7278/softautumn2026/commit/bfd231b130784e8a8b894bb3466bbcc4ded807a4), [React](https://github.com/LINDA7278/softautumn2026/commit/3433eb2b51db0e74ddccc3291836fdb52daa5f38) |
| Contact form does not clearly confirm sending (2 / 1) | Fixed the wording: an explanation before the form says it is a demonstration with local draft storage and no delivery service. The button says Prepare question. Valid input produces an explicit local-only confirmation and clears the draft; invalid input continues to show field errors and move focus. Actual email delivery is outside this client-side assignment and is not simulated. | [Form](https://github.com/LINDA7278/softautumn2026/commit/56eebc89640139ce408dc979cbe2e8073b091d44), [Confirmation](https://github.com/LINDA7278/softautumn2026/commit/50c291a93e7d62878750c4da78946f1c91c53890) |
| Mobile navigation changes position (1 / 4) | Improved: title above navigation at all widths, with links wrapping naturally, visible focus and a shared order in both stylesheets. A responsive layout remains intentional so links fit small screens. | [HTML styles](https://github.com/LINDA7278/softautumn2026/commit/00de60ae4819aac23a2dd6b1ab91ed3e63b79682), [React styles](https://github.com/LINDA7278/softautumn2026/commit/402da565dc00e675d0eb24e7697cd51dbcc69aa2) |

## Client change request

Visitors can star and unstar gigs, retain starred IDs in localStorage after reloading and select the starred-only filter. The published React programme is at listing/; the original listing.html remains available. The filter operates on loaded pages; Show more exposes subsequent pages. The existing homepage campaign is retained.

## Verification and limitations

The teacher's E6 automatic feedback confirms the E2–E6 checks passed at tag e6. The teacher explicitly allowed the earlier E1 header mismatch to be ignored. The final project extends the existing browser regression suite to check ticket-link discovery and fallback, contact validation and truthful local-only confirmation, and navigation order and overflow at 320, 375 and 1280 pixels. Tests use controlled API responses and do not establish live ticket availability or actual email delivery. Final test results are recorded in GitHub Actions. A repeat human usability test has not been performed. Previous assignment tags are retained.

## Maintenance

The site uses static HTML, CSS and JavaScript for the main pages, plus Vite, React, TypeScript, HashRouter and TanStack Query for the programme. Run npm ci and npm run build in app/ to build the programme. GitHub Actions assembles the static pages and app/dist at listing/. See README.md and ai-log.md for implementation and AI assistance.
