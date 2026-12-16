
# Pohjanpiha Festival

## Client-Side Programming – Autumn 2026

## Project Overview

Pohjanpiha Festival is a summer music festival in Alavus, Finland.

The goal of this project is to create a simple, fast, responsive and accessible website where visitors can explore the festival programme, find festival information and prepare contact enquiries.

## Live Website

https://linda7278.github.io/softautumn2026/

## Customer

- Festival: Pohjanpiha Festival
- Customer number: 3
- Location: Alavus, Finland
- Contact person: Noora Lehtimäki
- Festival dates: 16–17 July 2027

## Website Pages

- Home: Introduction to the festival.
- About: Festival information and accessibility.
- Programme: Festival gigs loaded from the API.
- Contact: Contact form with accessible validation.

## Technologies

- HTML5
- CSS3
- JavaScript
- JavaScript modules
- Fetch API
- LocalStorage
- GitHub Pages

## E1 and E2 – Website Structure and Styling

- Semantic HTML structure.
- Consistent navigation.
- Responsive desktop and mobile layouts.
- Consistent colours, fonts and spacing.
- Dark mode support.
- Keyboard accessibility.

## E3 – JavaScript Interactivity

- Programme filtering by stage.
- Accessible contact form validation.
- Clear validation and status messages.
- Contact form draft saving using LocalStorage.
- Festival information popover.

The contact form is a client-side demonstration and does not send messages to a server.

## E4 – API Integration

The website retrieves festival data from the course API.

API base URL:

https://vectorsigma.org/briefer/api/v1

Customer number: 3

### API Endpoints

- `/customer?customer=3`
- `/items?customer=3`

### E4 Features

- Dynamic festival programme.
- Festival information loaded from the customer API.
- Loading, empty and error states.
- HTTP 429 handling using Retry-After.
- Limited retry attempts.
- Pagination using the Show more button.
- Stage filtering on loaded programme data.
- Handling missing information and images.
- Responsive programme cards.

## Client Change Request

The client requested that visitors should be able to star gigs, keep their starred gigs after reloading the website and show only starred gigs.

### Implementation

The feature is implemented on the Programme page.

Visitors can:

- Star their favourite gigs.
- Remove gigs from their favourites.
- Keep their starred gigs after refreshing the page.
- Filter the programme to show only starred gigs.

Starred gig IDs are stored in LocalStorage.

Relevant files:

- `listing.html`
- `programme.js`
- `style.css`

## Project Structure

- `index.html` – Home page
- `about.html` – Festival information
- `listing.html` – Festival programme
- `contact.html` – Contact form
- `style.css` – Website styling
- `app.js` – Contact form interactivity
- `api.js` – API requests and retry handling
- `programme.js` – Programme rendering, filtering and favourites
- `customer.js` – Customer information rendering
- `plan.md` – Website plan
- `moodboard.md` – Visual design planning
- `ai-log.md` – AI usage documentation
- `README.md` – Project documentation

## Running the Project

The website can be accessed through GitHub Pages.

For local development, open the project using a local web server, such as Live Server in Visual Studio Code.

## AI Usage

AI assistance is documented in `ai-log.md`.
## E5 – React and TypeScript
 
The festival programme has been rebuilt using React,

TypeScript, Vite and React Router.
 
### E5 Features
 
- Reusable components with typed props.

- Typed API data using customer number 3.

- Loading, error, empty and data states.

- Stage filtering and pagination.

- Persistent starred gigs using LocalStorage.

- Individual gig detail pages.

- HashRouter navigation and a 404 view.

- Original festival styling reused.

- GitHub Actions deployment configuration.
 
### React Programme URL
 
https://linda7278.github.io/softautumn2026/listing/
 
### React Project Structure
 
- `app/src/App.tsx` – Programme and routing.

- `app/src/api.ts` – Typed API requests.

- `app/src/GigDetails.tsx` – Individual gig details.

- `app/src/main.tsx` – React entry point.

- `app/src/style.css` – Festival styling.

- `app/vite.config.ts` – Build configuration.

- `.github/workflows/deploy.yml` – Deployment workflow.

- `react.md` – Vanilla JavaScript and React comparison.
 
### Running React Locally
 
From the project directory:
 
    cd app

    npm install

    npm run dev
 
To create a production build:
 
    npm run build
 
The original HTML and JavaScript programme is retained

in listing.html.
 
The React and vanilla JavaScript comparison is

documented in react.md.

## E6 – TanStack Query

The React programme uses TanStack Query v5 for server state, instead of fetching in effects. UI state (stage selection and starred IDs) remains in React, with starred IDs persisted in localStorage.

- `app/src/queries.ts`: one QueryClient, customer-specific query keys, 60-second stale time, infinite cursor queries and cached detail data.
- `app/src/api.ts`: typed API responses and ApiError with HTTP status and Retry-After (seconds or HTTP date).
- HTTP 429 and 5xx retry at most three times after the first request. Retry-After takes precedence over exponential backoff; other HTTP errors are not automatically retried.
- The listing retains loading, error, empty and data states, Show more, stage filters and favourites. A fresh list → item → list visit reuses cached data. A direct detail URL can fetch the individual gig if it is not cached.
- `app/tests/e6-browser.mjs`: automated browser checks with deterministic mocked API responses. The separate `e6-check.yml` workflow installs dependencies, builds and runs these checks without deploying the development branch.
- The existing campaign homepage and original vanilla JavaScript listing are retained.

Peer usability tests are a separate part of E6. The three reports will be written from actual first-time observations under `peer/<code>.md`; no results are assumed or fabricated. See `peer/README.md` for the testing procedure.

## Final project handover

See [handover.md](handover.md) for all three peer findings, decisions and commit links. Ticket information is discoverable from Home and both programme listings. The contact form clearly prepares a question locally without sending it. Navigation uses the same title-above-menu order at all viewport widths. The published React programme retains the client-requested starred gigs and localStorage persistence; the original listing remains available. The final branch regression workflow covers the new changes and earlier features.
