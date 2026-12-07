E5 – Vanilla JavaScript vs React
Project
Pohjanpiha Festival

API customer number: 3
Implementation
The original festival programme was implemented using HTML, CSS and vanilla JavaScript.
For E5, I rebuilt the programme using React, TypeScript, Vite and React Router while keeping the original website design.
The React implementation includes:
Real API data
Typed API responses and component props
Reusable components
Stage filtering
Pagination
Persistent starred gigs using localStorage
Loading, error, empty and data states
Individual gig detail pages
HashRouter navigation
A 404 page
JavaScript size comparison
Measurement	Vanilla JavaScript	React
Programme JavaScript	6,558 bytes	Included in bundle
API JavaScript	1,163 bytes	Included in bundle
Total JavaScript	7.72 kB	264.21 kB
The React production bundle has a gzip size of 84.25 kB according to the initial production build.
React has a larger JavaScript size because the bundle includes the React library, React Router and application functionality.
The vanilla JavaScript implementation is considerably smaller.
Lighthouse comparison
Lighthouse measurements will be recorded after the React application has been published.
Measurement	Vanilla JavaScript	React
Performance	Pending	Pending
Accessibility	Pending	Pending
Best Practices	Pending	Pending
SEO	Pending	Pending
What was easier with React?
React made it easier to organise the programme into reusable components and manage changes to the user interface using state.
Filtering, starring and displaying programme data became more declarative.
TypeScript also helped define the expected API data structure and detect type errors during compilation.
What was harder with React?
React required additional dependencies, configuration and a production build.
Setting up Vite was initially difficult because the university network drive caused file resolution errors. Moving the project to a local C: drive folder resolved the development and build problems.
React Router and GitHub Actions also required additional configuration.
Recommendation to the client
For the current festival website, I would recommend the vanilla JavaScript implementation if simplicity, smaller download size and easy maintenance are the main priorities.
If the festival programme grows and requires more interactive functionality, React could be a better choice because of its reusable components, state management and routing.
Conclusion
This assignment helped me understand the differences between traditional JavaScript development and component-based React development. Both approaches have advantages depending on the project's requirements.
 