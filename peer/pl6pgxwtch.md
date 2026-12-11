# Peer usability test: pl6pgxwtch

Tested: 12.12.2026, phone (mobile browser) and supplied page text. Desktop browser not separately recorded.

## 1. First look

The homepage identifies Pohjanpiha Festival in Alavus: two days of music each July, three stages and around 30 artists. The intended audience appears to be music lovers and festival visitors. The prominent ticket controls and readable dark design communicate the festival purpose. This description is based on the tester's screenshot, not a separately recorded timed first-impression note.

## Tasks

| Task | Result | Time | What happened |
| --- | --- | --- | --- |
| 2 Practical | Not done | Not recorded | Area and accessibility described a festival in Alavus, but Festival details displayed Leipomo-kahvila Voisilmä, Kauppakatu 12, 60100 Seinäjoki and bakery opening hours. Correct festival address and exact dates were not obtained. |
| 3 Choose | Not done | Not recorded | Lineup displayed 12 bakery products, including almond cookies and blueberry pie, instead of artists, stages and performance times. A festival performance could not be selected. |
| 4 Ask | Unconfirmed | Not recorded | The contact form was found with name, email and question fields, a minimum-length instruction and a notice that it does not send email. The tester described behaviour as similar to the previous sites, but the exact outcome of the invalid and corrected submissions was not specified. |
| 5 Phone | Not done | Not recorded | The tester supplied the Area page content again during mobile testing; it displayed the same bakery address and opening hours rather than correct festival details. |

## Findings (most severe first)

### 1. Wrong business address and practical information (severity 4, heuristics 2 and 4)

The festival is described as being in Alavus, yet Festival details shows a bakery in Seinäjoki and bakery opening hours. This prevents a visitor from confidently planning a festival visit and could direct them to the wrong city.
Suggestion: ensure the customer data corresponds to Pohjanpiha Festival and show the actual festival address and dates.

### 2. Lineup contains bakery products instead of performers (severity 4, heuristics 2 and 4)

The Lineup page lists bread, cakes and pastries and their prices. No artists, performance times or stages appear in the supplied listing. The primary task of choosing a gig is blocked.
Suggestion: load the correct festival programme and use artist, stage and schedule labels. Verify the customer selection; the underlying implementation was not inspected.

### 3. Contradictory dietary information (severity 3, heuristics 4 and 5)

The wrong catalogue includes a cinnamon bun labelled Vegan while its information also lists lactose and eggs. The contradiction could mislead someone relying on dietary information.
Suggestion: remove the unrelated catalogue from the festival site; where dietary labels are provided, verify consistency with ingredient and allergen data.

### 4. Exact dates not visible on the supplied homepage (severity 2, heuristic 10)

The homepage states two days every July but does not show specific dates in the captured portion. The Area page also failed to provide festival dates.
Suggestion: prominently show the confirmed festival dates next to the ticket and visitor-information links.

## What went well

- Clear festival branding and prominent ticket buttons.
- Compact mobile navigation and readable text in the screenshot.
- Useful general accessibility information, including step-free routes, accessible toilets and a quiet rest area.
- Contact form explains its demo limitation and provides input guidance.

## Other things I noticed

Ticket purchase and exact contact-form validation were not verified. AI assisted in report organisation and suggested severity/heuristic classifications from supplied observations. No source code was inspected for these peer tests. Individual task durations were not recorded.
