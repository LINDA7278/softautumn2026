## E4 - Pagination Review (07.12.2026)

- **Tool used:** ChatGPT
- **What I asked for:** Help investigating the pagination issue reported by the automatic checker.
- **What I used and checked:** Tested pagination with five gigs per request and confirmed that all 30 gigs could be loaded. Updated the pagination button handling in programme.js. Removed the temporary limit parameter and successfully tested normal pagination again.
- **Verification:** Local tests passed. Automatic checker verification is pending.
## E5 – React Implementation (07.12.2026)
 
- **Tool used:** ChatGPT
 
- **What I asked for:** Help converting my existing festival programme into React and TypeScript using the course lecture instructions.
 
- **What I used:** Vite setup, troubleshooting network drive errors, JSX, TypeScript, reusable components, API integration, filtering, pagination, starred gigs, React Router and GitHub Actions configuration.
 
- **What I checked:** React development server, festival styling and production build compilation.
 
- **Verification:** The production build passed. Final functionality testing, Lighthouse measurements and live deployment verification are pending.
 ### E5 Final Verification
 
- React and TypeScript production build passed.

- GitHub Actions deployment succeeded.

- Both versions were tested using Google PageSpeed Insights.

- Actual Lighthouse scores were recorded in react.md.

- React achieved 97 in Performance, 100 in

  Accessibility, 100 in Best Practices and 91 in SEO.

- Final manual functionality verification is pending.

## E6 – TanStack Query implementation (09.12.2026)

- **Tool used:** ChatGPT with the connected GitHub repository, authorized to edit and commit on a separate development branch, not main or assignment tags.
- **Request:** Implement Lecture 11's TanStack Query requirements while preserving E1–E5 and the campaign feature, and prepare for the three peer tests described in Lecture 12.
- **What AI produced:** A shared QueryClient, useInfiniteQuery for cursor pagination, useQuery for item detail with cached list data, typed ApiError and Retry-After handling, loading/error/empty states, and a branch-only automated browser test workflow.
- **Review against Lecture 11:** The previous AI-written E5 version fetched in useEffect and kept server data, loading and error state in useState. E6 replaces these with the v5 object syntax and query cache; useEffect remains only for localStorage UI persistence. Retry logic now lives in the QueryClient, not a second retry loop in fetch.
- **Repository repair:** Four files had unresolved merge markers after the campaign change. The working E5 versions were restored before migration; the campaign implementation was kept. The initial CI run installed dependencies but reported TS1294 for parameter properties in ApiError. Explicit class fields fixed this without disabling TypeScript checks.
- **Verification:** Automated checks are recorded in the branch's GitHub Actions runs. The tests use mocked API responses; live deployment and the course checker have not been verified for E6. Peer testing requires the student's genuine observations and is not yet complete.

## Final project improvements (16.12.2026)

- **Tool:** ChatGPT with authorized GitHub write access on final-development only.
- **Request:** Address the three findings from the actual Moodle peer report etfivczwcq, preserve E1–E6 and live tags, document changes and run regression tests.
- **AI implementation:** Dedicated ticket information and links without invented prices or availability; reject known example ticket URLs; explicit client-side contact form description and confirmation; consistent responsive header styling; handover with individual commit references and expanded browser checks.
- **Verification:** GitHub Actions runs the production build and controlled browser regression tests. No repeat human usability test or real ticket purchase was performed. The official E6 checker passed the E2–E6 checks, with the E1 mismatch waived by the teacher. Final publication requires student approval.
