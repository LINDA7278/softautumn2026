# E5 – Vanilla JavaScript vs React
 
## Project
 
Pohjanpiha Festival
 
API customer number: 3
 
## Implementation
 
The original festival programme was implemented using

HTML, CSS and vanilla JavaScript.
 
For E5, I rebuilt the programme using React, TypeScript,

Vite and React Router while keeping the original website

design.
 
The React implementation includes:
 
- Real API data

- Typed API responses and component props

- Reusable components

- Stage filtering

- Pagination

- Persistent starred gigs using localStorage

- Loading, error, empty and data states

- Individual gig detail pages

- HashRouter navigation

- A 404 page

- GitHub Actions deployment
 
## JavaScript Size Comparison
 
| Measurement | Vanilla JavaScript | React |

|---|---:|---:|

| Programme JavaScript | 6,558 bytes | Included in bundle |

| API JavaScript | 1,163 bytes | Included in bundle |

| Total JavaScript | 7.72 kB | 264.21 kB |
 
The React production bundle has a gzip size of 84.25 kB

according to the initial production build.
 
React has a larger JavaScript size because the bundle

includes the React library, React Router and application

functionality.
 
The vanilla JavaScript implementation is considerably

smaller.
 
## Lighthouse Comparison
 
Both versions were tested using Google PageSpeed Insights

in Mobile mode on 7 December 2026.
 
| Category | Vanilla JavaScript | React |

|---|---:|---:|

| Performance | 100 | 97 |

| Accessibility | 100 | 100 |

| Best Practices | 100 | 100 |

| SEO | 91 | 91 |
 
Both implementations achieved strong Lighthouse results.
 
The vanilla JavaScript version scored three points higher

in performance in the selected tests, while the other

scores were identical.
 
Although React has a larger JavaScript bundle, it still

achieved a performance score of 97.
 
Lighthouse scores can vary between individual tests.

These are laboratory measurements rather than real-user

performance data.
 
## What Was Easier with React?
 
React made it easier to organise the programme into

reusable components and manage changes to the user

interface using state.
 
Filtering, starring and displaying programme data became

more declarative.
 
TypeScript also helped define the expected API data

structure and detect type errors during compilation.
 
## What Was Harder with React?
 
React required additional dependencies, configuration

and a production build.
 
Setting up Vite was initially difficult because the

university network drive caused file resolution errors.

Moving the project to a local C: drive folder resolved

the development and build problems.
 
React Router and GitHub Actions also required additional

configuration.
 
The GitHub Actions deployment initially failed, but the

workflow was corrected and the deployment succeeded

after rerunning it.
 
## Recommendation to the Client
 
For the current festival website, I would recommend

the vanilla JavaScript implementation because of its

simplicity, smaller download size and slightly better

performance score.
 
If the festival programme grows and requires more

interactive functionality, React could be a better

choice because of its reusable components, state

management and routing.
 
## Live Websites
 
Vanilla JavaScript:
 
https://linda7278.github.io/softautumn2026/listing.html
 
React:
 
https://linda7278.github.io/softautumn2026/listing/
 
## Conclusion
 
This assignment helped me understand the differences

between traditional JavaScript development and

component-based React development.
 
Both approaches have advantages depending on the

project's requirements.
 
The React application was successfully built and

published using GitHub Actions.
Programme - Pohjanpiha Festival
 