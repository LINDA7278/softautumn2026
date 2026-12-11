# Peer usability test: ut16xj4az1

Tested: 12.12.2026, Windows laptop (Microsoft Edge) and phone (mobile browser).

## 1. First look

The homepage identifies Mäkelän Farm Shop and introduces fresh produce, local food and homemade farm products. The apparent audience is customers interested in locally produced food. The heading, farm photograph and product link communicate the purpose clearly. These descriptions were prepared with AI assistance from the tester's screenshot; a separate timed first-impression note was not recorded.

## Tasks

| Task | Result | Time | What happened |
| --- | --- | --- | --- |
| 2 Practical | With trouble | Not recorded | The Opening Hours and Directions sections contained general advice rather than exact details. Further exploration revealed Kurikantie 412, 60800 Ilmajoki, a contact person, weekday hours 10–17, Saturday hours 10–14 and summer hours Monday–Saturday 09–19. |
| 3 Choose | Product information found | Not recorded | The catalogue showed 12 products with prices and units, including beetroot at €2.10/kg marked limited stock. The tester supplied the catalogue content; a personal product choice was not separately recorded. |
| 4 Ask | Not done | Not recorded | The tester reported no visible change after saving. A subsequent screenshot showed empty fields and submitted values in the URL, without a visible confirmation. The exact invalid-email validation behaviour was not independently established. |
| 5 Phone | With trouble | Not recorded | Mobile screenshots showed readable navigation and the Opening Hours and Directions sections, but these sections again contained no exact hours or address. Finding the exact details on mobile was not confirmed. |

## Findings (most severe first)

### 1. No clear form submission feedback (severity 3, heuristic 1)

After clicking Save Message the tester reported that nothing appeared to change. The subsequent screenshot showed cleared fields but no confirmation or error. A visitor cannot tell whether the message was saved.
Suggestion: show an explicit status message, explaining whether the form is a local demonstration or actually sends a message.

### 2. Submitted information appears in the address bar (severity 3, heuristic 5)

The screenshot following submission showed form values, including an email and message, in the URL query string. This unnecessarily exposes personal information in URLs and potentially browser history.
Suggestion: prevent default GET submission for a client-side demonstration, validate inputs and avoid putting personal data into the URL. No personal values are reproduced here.

### 3. Practical information is split between vague and specific sections (severity 2, heuristics 4 and 10)

The dedicated Opening Hours and Directions headings tell the visitor to check the website or contact the shop, although specific hours and address are available elsewhere. This was also visible on the phone.
Suggestion: put the actual address and opening times directly under these headings, or clearly link to the authoritative information.

### 4. Large mobile header and navigation (severity 2, heuristic 8)

The mobile homepage screenshot shows the title and four vertically stacked links occupying much of the screen before the main content.
Suggestion: reduce vertical spacing while preserving usable touch targets.

## What went well

- Clear business identity, relevant photograph and product call to action.
- Product prices, units and availability indicators are useful. Search, filters and sorting controls are visible.
- Mobile content fits the visible screen and text is readable.

## Other things I noticed

Some product entries lacked an image link in the copied text; whether images actually failed to render was not verified. AI assisted in organising supplied observations and assigning suggested heuristic/severity ratings. Individual task durations were not recorded and are not invented.
