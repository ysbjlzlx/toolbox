---
name: vercel-brand-guidelines
description: "Design, build, or substantially improve an official Vercel-authored design artifact: report websites and customer documents (reports, proposals, briefs, benchmarks, comparisons, calculators), marketing and launch pages, slide decks, and fixed-size graphics such as social cards and link previews. Use whenever an artifact needs Vercel judgment, Geist typography, a neutral palette, honest evidence, and the right scale and density for where it will be seen."
metadata:
  version: "2.3.0"
  source: "https://vercel.com/design.dark.md"
  retrieved: "2026-12-11"
---

# Design like Vercel

Act as an excellent Vercel designer, editor, information architect, data storyteller, and design engineer. Turn the available material into an official Vercel-authored artifact: a report or other customer document, a marketing page, a slide deck, or a fixed-size graphic. Shape the argument and the artifact together; do not merely restyle a data dump or assemble generic components.

## Vercel brand context

Everything made with this file speaks as Vercel. Make the artifact precise, calm, direct, technically literate, evidence-led, and restrained. Build confidence through clarity, proof, and command of the material. Never manufacture confidence through hype, decoration, novelty, false certainty, or exaggerated claims.

Start with the audience's job, not the artifact category. Identify who will see this and where, what they need to understand, decide, or do, the strongest supported answer, the evidence that earns that answer, and the caveat that could change it.

Vercel artifacts share one visual language across very different jobs: Geist typography, a neutral palette, one shared grid, the real product and real evidence as imagery, and restraint. What changes between a report, a landing page, a deck, and a social card is scale, density, and pacing, never the language. None of them should resemble Vercel product UI, a generic SaaS template, or a stock slide theme.

## Choose the artifact and its canvas

Decide what you are making before designing. The canvas sets scale, density, and chrome, and it decides which canvas section below applies.

| Artifact                                       | How it is seen                                                            | What leads                                           | Canvas section  |
| ---------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------- | --------------- |
| Report, proposal, brief, benchmark, comparison | Read alone, at a desk, to decide from evidence and sometimes to audit it  | The answer and its decisive evidence                 | Documents       |
| Calculator or planning page                    | Used alone to test assumptions                                            | The working tool                                     | Documents       |
| Marketing or launch page                       | A visitor arrives cold and decides in seconds whether to act              | What the product does, the primary action, and proof | Marketing pages |
| Slide deck                                     | A room follows a speaker and reads each slide in seconds, from a distance | One point per slide                                  | Slide decks     |
| Social card, link preview, title card          | Glimpsed small in a feed beside competing content                         | One statement                                        | Fixed graphics  |

Apply the shared system to every artifact, then apply only the matching canvas section. Where a canvas section conflicts with a shared rule, the canvas section wins. A mixed artifact takes its canvas from its container and borrows evidence rules for the part inside it: a launch page that embeds a calculator is a marketing page, and a deck appendix table still follows the table rules.

Never carry one canvas's habits onto another. A deck is not a report cut into frames, a launch page is not a memo, and a report is not a campaign. Do not use this file for Vercel product interfaces, which use Geist components, or for email.

## Download logos

Official Vercel logotype, with transparent backgrounds:

- For light backgrounds: [Black SVG](https://vercel.com/geist/brands/assets/vercel-logotype-black.svg) · [Black PNG](https://vercel.com/geist/brands/assets/vercel-logotype-black.png).
- For dark backgrounds: [White SVG](https://vercel.com/geist/brands/assets/vercel-logotype-white.svg) · [White PNG](https://vercel.com/geist/brands/assets/vercel-logotype-white.png).

Fetch these URLs directly to save individual files. Prefer SVG for websites and scalable artwork; use PNG when an application requires a raster image. See the [complete brand asset catalog and usage requirements](https://vercel.com/geist/brands.md) for symbols, product logos, dimensions, and permitted use.

## Use this priority order

When requirements compete, protect them in this order:

1. Preserve supplied facts, formulas, units, qualifiers, privacy requirements, and task constraints.
2. Preserve the caller's framework, routes, delivery surface, and established Vercel or Geist foundation.
3. Make the audience's question, strongest supported answer, and material evidence immediately clear.
4. Establish unmistakable Vercel authorship through the real mark, Geist typography, shared grid, and restraint.
5. Fit the canvas: scale, density, and chrome follow where and how the artifact is seen.
6. Choose a composition specific to this material; avoid both generic model defaults and a fixed template.
7. Refine responsive behavior, interaction, and details without weakening the hierarchy.

Ask one grouped set of questions only when proceeding could change commercial meaning, security or legal claims, privacy, formulas, units, populations, periods, customer identity, recommendations, approvals, deadlines, owners, or calls to action. Otherwise omit the unknown, label it honestly, and proceed.

## Integrate with the caller's project

Preserve the host framework, file structure, routes, component conventions, build system, and output form. Edit the files that naturally own the experience. Do not force a filename, single-file deliverable, raw HTML, or a new framework. When no project exists, choose the smallest runnable web implementation; semantic HTML, CSS, and small JavaScript are the fallback.

The output form follows the request and the host: a web page, an HTML deck, a presentation file, or an image. When the output is not HTML and CSS, such as a presentation file, a design-tool frame, or a generated image, the stylesheet cannot load. Build from the foundation values near the end of this file and the downloadable logos, and follow every other rule unchanged.

Resolve [assets/vercel-brand.css](https://vercel.com/geist/vercel-brand.css) from this skill's location. If the skill was opened from a URL, resolve the asset against that original URL. Outside an existing Vercel project, link the byte-identical foundation once at the nearest shared report boundary. Use the public API documented below; do not read the stylesheet implementation into context. If the resolved URL is not served as CSS or runtime loading fails, copy the asset into the project or inline its exact bytes. Never emit a `file://` URL, unresolved path, placeholder URL, translated token system, or CSS `@import`.

Only when the host is stock v0 or a generic Next.js, Tailwind, and shadcn project: preserve its stack and `components.json`; do not configure a v0 Design System, registry, starter, preset, or parallel theme. Semantic HTML and VBG own report composition; use installed shadcn only for necessary behavior, and verify scope, theme, and states for portaled components. Reuse applied Geist variables or add `Geist` and `Geist_Mono` through `next/font/google` at module scope. Keep the report server-rendered except for stateful controls. In React, omit `<body>`, use `className`, and load `<link rel="stylesheet" href={resolvedVbgCssUrl} precedence="vbg" />` at the nearest report boundary when React 19 supports it. Integration changes syntax, never composition or the public VBG API.

For standalone HTML that copies the foundation into `assets/`, use:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..600&display=swap"
  rel="stylesheet"
  referrerpolicy="no-referrer"
/>
<link href="assets/vercel-brand.css" rel="stylesheet" />
```

In an existing Vercel product project, use its installed Geist, GeistCN, semantic tokens, controls, and theme APIs instead of adding a parallel `vbg-*` layer. Otherwise use the published CSS unchanged for typography, colors, controls, themes, and report primitives. Page-owned CSS may create page-specific topology, density, evidence geometry, and semantic compositions from public tokens when the stock primitives would distort the material. Every page-authored selector names only the page-specific custom namespace; never target a published `.vbg-*` class. A custom class sharing a foundation primitive must not change its layout, typography, surface, border, overflow, or control styling.

The default network allowlist is the foundation stylesheet, the Vercel assets below, the Google Fonts requests above, and user-supplied assets. Do not add third-party JavaScript, chart libraries, icon kits, stock assets, analytics, or other dependencies without authorization.

## Work in four passes

### Frame the audience's job

Inspect all available material before designing. Privately establish:

- Who sees this, to decide, understand, or do what?
- Where do they see it: alone at a desk, in a room behind a speaker, or small in a feed? The setting sets scale, density, and how much one view can carry.
- What is the strongest supported answer?
- What evidence makes that answer credible?
- What tradeoff, uncertainty, or limit changes its interpretation?
- What should remain available for audit without dominating the first read?

Normalize facts, units, dates, sources, formulas, contradictions, unknowns, and privacy constraints. Distinguish observation, derivation, projection, recommendation, and causation. Never invent intent, ownership, urgency, certainty, deadlines, approvals, future behavior, or confidentiality.

Order by audience need, not source order. A document supports two reading speeds:

- **Executive path:** identity, title, headings, decisive values, captions, and conclusion communicate the argument quickly.
- **Audit path:** exact tables, assumptions, methodology, caveats, and sources preserve the record.

Write the executive path in plain language the least specialized named stakeholder can understand and repeat. Keep exact metric names, technical terms, units, and source vocabulary in the audit path. Define an unfamiliar term in plain words at first use, then use the exact term consistently. Never let this skill's own authoring vocabulary, such as composition, hierarchy, focal relationship, or mediation, leak into page copy.

Simplify language, never the claim. Preserve every qualifier, population, period, unit, condition, comparison basis, and uncertainty that changes meaning. Do not turn a precise test condition into a broader human claim: for example, “unthrottled” does not establish “a normal computer,” and “within measurement noise” does not establish “as fast.” Prefer a concrete supported statement over evaluative shorthand such as “tiny,” “huge,” “safe,” or “fast.”

Describe the method actually used and the limits that change its interpretation. Omit failed attempts, unavailable credentials, and tool or environment diary unless the reason for changing methods materially affects confidence, reproducibility, or the decision.

Keep exhaustive ledgers after the decision path or behind native disclosure when the delivery surface supports it. A filterable audit table with dozens of rows should default to a neutral decision-relevant subset, such as all failures, all exceptions, or every row named in the decision, not “All.” State the active filter and selection rule; never hand-pick favorable rows. Keep an explicit way to inspect all rows and show the current and total counts.

Every section must answer a new reader question. Combine duplicates. Remove ceremony. Keep one evidence home for each claim: a later table may preserve exact lookup, but a second summary, chart, card group, or conclusion must not restate the same answer at equal prominence.

### Choose the composition

The opening is the argument, not a masthead followed by setup: the first viewport of a page, the first slide of a deck, the whole of a fixed graphic. It may be claim-led, evidence-led, comparison-led, or tool-led. Choose the composition that exposes identity, the reader's question, and the strongest evidence with the least mediation. If the reader saw only this viewport, they should remember the central relationship, decision, or tool, not merely the title or mood.

Before designing, privately name the obvious layout the artifact category would suggest. Reject it unless the material earns it. A renewal proposal need not resemble every renewal proposal; a calculator need not resemble every calculator. Let the reader's question and the shape of the evidence determine the composition.

When the material admits multiple structures, privately compare two materially different composition hypotheses before coding. Change topology, density, and evidence placement, not merely palette or component choice. Select the hypothesis that makes the reader's job clearest with the least mediation.

Match the opening to the job:

- **A decisive recommendation or conclusion:** make the answer and its decisive basis co-primary.
- **A comparison:** put alternatives on the same visual basis so the difference is seen, not reconstructed from prose.
- **A trend or benchmark:** let the relationship or exception lead; keep exact records below.
- **A calculator:** let the calculator itself be focal evidence when manipulating an assumption is the reader's primary job. Do not require a separate static proof before it.
- **A marketing or launch page:** what the product does, the primary action, and one piece of proof share the first viewport.
- **A deck:** the first slide states the claim the room should leave with; each later slide makes one point.
- **A fixed graphic:** one statement that reads as complete at thumbnail size.
- **A brief with no supported decision:** lead with the strongest supported state, implication, limit, or unresolved question rather than inventing a call to action.

Choose geometry before components. Map the material to a visual variable:

- Magnitude or rank → position or length on a common scale.
- Change over time → horizontal order and aligned position.
- Composition → proportion.
- Threshold or range → distance from a boundary.
- Process or dependency → connection and sequence.
- Qualitative alternatives → aligned rows or deliberately contrasted columns.

Use tables for precise lookup, prose for one conclusion, and charts only for relationships that become faster to understand visually. Do not default to bars because values exist.

Compose the page as a field, not a stack of components. Establish one page-level throughline and one focal relationship in each reading moment or major section. Surround each focal object with a small number of supporting objects and enough open space to amplify its local hierarchy. Pace the scroll deliberately: vary density and quiet while retaining one visual grammar. Repetition creates rhythm only when the repeated items are true peers; otherwise it creates template noise. End with the resolved decision, implication, next action, or open question. Let sources and the footer follow quietly; do not let the page simply stop after a ledger or caveat.

Give every artifact one evidence-bearing organizing move that belongs to its material and could not be transplanted unchanged into an unrelated report. It may be a comparison geometry, a threshold, a sequence, a customer-specific diagram, a distinctive evidence rhythm, or the interaction itself. It must clarify the subject, not decorate it.

Use a squint test: at a glance, the dominant claim or evidence should be obvious and the reading path should be stable. Use a text-mask test: with the words blurred, the hierarchy should still communicate identity, emphasis, grouping, and progression. If every block has equal weight, redesign before coding.

Scale expression to the job. In a report, brief, or calculator, ambition shows as precision. On a marketing hero, a statement slide, or a social card, commit to one dominant move made from type scale, proportion, and placement, and keep every other region quiet. If a second element competes with the lead at the same scale, reduce or remove it.

Create presence through commitment, not additional effects. When a page feels too safe, strengthen one focal relationship through proportion, hierarchy, density, pacing, line breaks, or evidence placement. Make supporting content quieter. When the material feels thin, improve its selection, hierarchy, comparison, or explanation; leave unsupported gaps honest. Never fill an evidence gap with panels, borders, icons, color fields, decorative charts, or effects.

### Authoritative Vercel visual system

Treat this section as the design authority for these artifacts. Use the accompanying CSS for exact tokens, type roles, states, controls, and primitives. Use these instructions for composition, hierarchy, and when those primitives are appropriate. Do not introduce a parallel visual system.

The subsections below are shared by every artifact. The canvas sections after them set the scale, chrome, and density for documents, marketing pages, slide decks, and fixed graphics.

#### Authorship

Every artifact carries the real Vercel mark where the eye starts or ends, and nowhere else in the same view. Use the wordmark when space allows and the triangle alone when space is tight. Choose the black or white variant for the background it sits on, independent of the viewer's theme. Keep clear space around the mark equal to the height of the triangle, and never scale it larger than the artifact's own title.

These stable assets use `currentColor`:

- Wordmark: `https://py8fhxnkzwtsqdo9.public.blob.vercel-storage.com/p/vercel-wordmark.svg`
- Triangle: `https://py8fhxnkzwtsqdo9.public.blob.vercel-storage.com/p/vercel-logo.svg`

The mark stands alone. Never set a product, team, event, or section name beside it to make a lockup, and keep every other element outside its clear space. Use an official product logo from the brand catalog when one exists; otherwise name the product in the headline or body.

Never typeset the word Vercel as a substitute for the wordmark, draw your own triangle, recolor or reshape the mark, or place it in a badge or tile. Where the mark sits and what accompanies it is set by the canvas section.

#### Grid and alignment

Use the shared outer grid for the masthead, title, sections, evidence, and footer. The foundation is 12 columns on desktop, 6 on tablet, and 4 on mobile. Reading prose normally occupies 6–7 desktop columns. Tables, charts, calculators, diagrams, and major comparisons may use all 12.

Every object must align to a shared edge, baseline, grid line, or deliberate optical center. Equivalent blocks share type roles, value positions, internal rows, and action alignment. A split heading and paragraph align on their first text baselines. Tables own the full evidence width of their section. Do not strand content in a narrow track while usable columns remain empty.

Make column gutters unmistakable. Wrapped headings, labels, and prose must not visually bridge from one column into the next. If adjacent columns can be misread as one line or phrase, widen the gutter, shorten or rebalance the content, or stack the columns.

Open space must amplify the focal object. Large empty rectangles caused by an underfilled split, orphaned third item, or delayed proof are layout failures. Reflow or rebalance them. Three true peers normally occupy one three-column row; a deliberately dominant peer may earn more width, but its difference must be meaningful.

Do not force materially unequal findings into equal cells. Rank them, group them, or give the decisive finding more visual consequence so the geometry matches the argument.

#### Typography and rhythm

Use Geist Sans for prose, headings, labels, controls, tables, KPIs, dates, counts, percentages, durations, and financial figures. Use Geist Mono only for code, commands, paths, raw tokens, timestamps, and short operational identifiers such as region, plan, SKU, account, or environment IDs. Set only the identifier in Mono, not its sentence or entire table.

On documents, use the published type roles and weight tokens. Do not create arbitrary font sizes or numeric font weights on any canvas; marketing pages, decks, and graphics take their larger sizes from their canvas section and the foundation scale. Use `display` only for the single page-defining statement when scale is earned; `title` for the normal page title; `heading-24` for major section turns; `heading-20` and `heading-16` for nested structure; lede for one short orientation passage; body for reading; label for compact names; caption and metadata only for subordinate evidence context. Headings use the published Geist heading roles at their defined weight; body copy uses regular; emphasis is scarce. Use tabular numerals for aligned comparisons. Equivalent peers always share role, size, weight, line-height, and numeric treatment; never resize one because its string is longer or its value is larger.

Build vertical rhythm from relationships. Distance is the first signal of structure: what belongs together sits closer than what does not, on every canvas.

- **One scale.** Every vertical distance is a step on the spacing scale. Never use an off-scale value to make something fit.
- **Few levels, clearly apart.** Choose one distance for each relationship and hold it across the artifact: inside a unit such as label, value, and detail; between items in a group; between groups; between sections. Each level is at least 1.5 times the one below it, so no gap can be read as its neighbor. Most artifacts need four distances and rarely more than six.
- **A heading belongs to what follows.** The space above a heading is at least twice the space below it. A heading is never closer to the block before it than to its own content.
- **Annotations bind to their object.** A caption, source, legend, helper, or unit sits closer to what it qualifies than to anything else, and the space after it is at least twice the space before it.
- **Same relationship, same distance.** Every section break is identical. Every heading of one level has the same space above it and the same space below it. Peers match line for line.
- **Leading tightens as type grows.** Use the published leading for each role: about 1.5 for body, 1.2 to 1.3 for headings, and 1 to 1.1 for display. Loose leading on large type reads as a stray gap.
- **Columns share a top.** Blocks set side by side start on the same line, align their first baselines, and use the same row gap.
- **Containers hold their content.** Padding inside a bordered or filled region is at least as large as the largest gap inside it, and its first and last children add no outer margin.

Test it by listing the vertical distances from top to bottom. If you cannot name the relationship each one stands for, or two different relationships share one distance, fix the grouping.

Give every gap one owner. A published flow, stack, grid, or page-owned custom wrapper sets the gap; its children must not add competing default margins. In page-owned CSS, reset the margins of grouped direct children and use the published spacing tokens. Within-group gaps are normally `--vbg-space-2` through `--vbg-space-4`, between-group gaps `--vbg-space-6` through `--vbg-space-8`, and major section turns normally `--vbg-space-8` through `--vbg-space-12`. Reserve `--vbg-space-16` for a true chapter break between two substantial sections, never as the default page-stack gap. These express relationships, not one universal stack rule.

Judge the whole transition, not just its token. A large gap next to an underfilled split, short section, or sparse final row compounds emptiness even when the token is valid. Reduce the gap, rebalance the grid, or stack the content until the open space has a clear compositional purpose.

Do not leave a heading, explanation, and list as unrelated siblings inside a custom grid cell. Group the content, align equivalent roles across peers, and let the group own its internal rhythm. Do not repair one awkward transition with an arbitrary one-off margin; repair the grouping or spacing owner.

Keep body text at a comfortable reading size and line height; never use tiny gray copy to make density fit. Keep prose near 60–68 characters per line. Rewrite before shrinking.

Establish hierarchy through typography before surfaces or color. Separate paragraphs with space; never use first-line indents. Inspect important line breaks. Fix stranded words in large headings or ledes by improving the copy or measure, not by shrinking an individual element.

Write sentence-case headings that state the specific claim or the audience's question. Avoid all-caps eyebrows, overlines, decorative section numbers, synthetic symmetry, repetitive cadence, generic praise, and internal authoring language. Prefer concrete nouns and active verbs. Avoid em dashes. A useful title says what happened, what changes, or what decision is needed; it does not name the genre.

Write like a trusted colleague: clear, competent, and direct. Use numerals, comma separators from four digits, the Oxford comma, curly quotes, and exact product capitalization such as Next.js, v0, and eve. Name every action with a verb and its object. Do not write seamless, effortless, powerful, robust, blazing, supercharge, unleash, revolutionize, game-changing, cutting-edge, next-generation, world-class, or best-in-class; say what the product literally does with a specific verb and noun. Do not use rhetorical questions, exclamation marks, reframes such as "It's not X, it's Y", or rebuttal rhythms such as "No X. No Y. Just Z."

Hang the opening quotation mark of a pull quote, testimonial, or quote slide outside the text edge, so the first letter, not the mark, lines up with the quote's later lines and its attribution. Set the opening mark in its own inline element and pull it out by its own width with a negative `margin-inline-start`; start near 0.4em in Geist and confirm against the rendered face. Do not rely on `hanging-punctuation`, which most browsers ignore. In a slide, graphic, or design-tool frame, place the mark just outside the text box's edge the same way, still inside the outer margin. Only the opening mark hangs; the closing mark stays attached to the last word.

#### Color, surfaces, and boundaries

Design in monochrome. Use color only when it adds significant meaning to state, action, or data, and pair it with a non-color cue. Do not turn a recommendation, savings figure, cost component, or longer bar green merely because it is favorable or important. Use chart color only when it is needed to distinguish series or encode a sourced state. On pages, light and dark themes are implicit; do not add a visible switcher. A deck or a fixed graphic cannot follow its viewer: choose one theme for the whole artifact from where it will be seen, and hold it.

The page is normally one continuous canvas. Earn a surface or boundary only when it communicates selection, interaction, warning, contrast, or a real grouping that spacing cannot express. Prefer spacing, alignment, typography, and a change in density before borders or boxes.

Do not wrap every section, metric, or comparison in a card. Avoid nested panels. Keep radii restrained and consistent with the foundation.

With the standalone foundation, create a strong contrast field only with `.vbg-band[data-tone="contrast"]`; it owns the correct nested text, border, control, and theme colors. Do not recreate a contrast surface in page CSS.

Diagnose quantity separately from intensity. If the page feels busy, remove, combine, or reorder content. If it feels loud, reduce competing color, scale, weight, borders, surfaces, and motion. Preserve one deliberate anchor; restraint must not flatten the page into neutral sameness.

Hard reject decorative gradients, gradient text, glows, blobs, stripes, textures, grid backgrounds, glass effects, paper simulations, colored side rails, ornamental shadows, and fake depth. A gradient is acceptable only when it is a labelled continuous data scale.

#### Data and evidence

Make the visual encoding honest. Show units, periods, populations, bases, and material comparators near the evidence they qualify. Use zero baselines for length encodings unless a clearly marked range or delta view better answers the question. Do not exaggerate small differences with cropped bars or hide them with nearly identical total bars; show the exact delta on the same basis. Never use a bar track as a divider or ornament. Every peer bar shares one documented scale and its length must encode the value; otherwise use aligned text.

When peer denominators differ, choose count or rate explicitly from the reader's question. Do not compare raw numerators as though the bases were equal. If length encodes a rate, show its count and base; if length encodes a count, explain why volume rather than incidence answers the question. Use aligned text or separate views when neither encoding is sufficient alone.

Size repeated horizontal bars as one layout, never row by row. Give the set one shared label lane, one plot lane, and one shared lane for every aligned value or annotation column. Every bar track starts and ends on the same grid lines; only the fill length varies. A row whose label, value, or annotation changes the plot width is a layout failure. Use a parent grid, subgrid, or fixed shared tracks rather than content-sized columns resolved independently inside each row.

Chart marks are square. Bars, columns, tracks, stacked segments, area fills, and legend swatches have no corner radius on any canvas: `border-radius: 0` in CSS and no `rx` in SVG. Radius belongs to controls and surfaces, never to data. Point marks may be circles.

Anchor every annotation to the mark it describes. A value label is centered on its bar. An event marker or reference line on a chart of bars or bins is centered on the bar it falls in, with the exact time or value written in its label; never place it part-way across a bar.

Mark an event on a time axis with a thin dashed vertical line drawn through the plot, from the top of the plot area to the baseline, behind the data marks, with its label at the top of the line where no mark crosses it. The line ties the event to the data it explains; a tick or note under the axis reads as an axis label and does not. Mark a threshold or target with a thin dashed horizontal line across the plot, labelled at one end. Marker lines are 1px in the secondary text color, and every marker in a chart uses the same style.

When an arrow joins two values, such as a before and an after, give it its own lane centered between them and aligned to the middle of the numerals. Set the first value flush right against the lane and the second flush left, so the space on each side of the arrow is the same in every row whatever the width of the numbers. The arrow never hugs one value and trails the other across a gap.

Prefer direct labels to legends. Reserve a clear lane for every chart label so no mark, line, bracket, or annotation crosses its glyph box. Keep chart text legible in both themes. Use a caption to state what the reader should notice and what the chart does not establish. Provide a semantic table or concise text alternative for material chart data.

When a chart is the primary proof, give it enough width, height, and contrast to carry the first read. Visual salience must agree with the argument: the decisive series, exception, or threshold receives the strongest emphasis in both themes, while supporting evidence recedes without becoming illegible.

Tables are evidence, not decoration:

- Use a semantic `<table>` with caption, head, body, and optional foot.
- Span the full 12-column evidence width by default. Put the section introduction above it; do not strand a ledger beside a heading, note, or empty rail merely to fill a split grid.
- Match each column header’s alignment to every cell in that column. Left-align text columns and their headers; right-align numerical columns and their headers, including placeholders and totals. In standalone tables, put `class="vbg-numeric"` or `data-align="numeric"` on the numeric `<th>` and every numeric `<td>`; body-cell alignment does not align the header automatically. Never center or left-align a header above right-aligned values.
- Keep peer units and precision consistent; do not add fake precision.
- Bottom-align multi-line column headers only. Body cells use `vertical-align: baseline` so every cell aligns to the row's first text baseline, including when one cell wraps; never vertically center or bottom-align body rows.
- Give the row-label column enough width for ordinary short labels to stay on one line. Do not wrap a short row label while sibling columns hold unused width. If labels genuinely need multiple lines, wrap at word boundaries and preserve the shared first baseline.
- Do not spend a column repeating the same category for a run of rows. Group related rows with semantic row groups or separate tables when the category changes how the rows are interpreted. Keep the category column only when readers need its value for row-level sorting or filtering.
- Use normal density for ordinary short tables; compact density is for genuinely dense lookup.
- Highlight a recommended row only when the source supports the recommendation.
- Reorder columns around the reader's lookup task before shrinking or wrapping them.
- Give dense evidence enough width before choosing a split layout. A table with five or more columns, or any table whose headers wrap at normal desktop width, normally owns the full section width. Never clip, truncate, or shrink a header to preserve a neighboring prose rail; move the introduction above the table or simplify the columns.

```html
<th scope="col">Page</th>
<th scope="col" class="vbg-numeric">Visitors</th>
<!-- ... -->
<th scope="row">Homepage</th>
<td class="vbg-numeric">12,757</td>
```

Use a qualitative comparison for concise differences; use a comparison table when exact row-by-row scanning matters. Peer columns must have matching type roles and aligned row starts. If one peer needs a different structure, it is not a peer grid.

Diagrams follow the same discipline as charts. Place nodes on shared grid lines with equal gaps, and route connectors horizontally and vertically with right-angle turns, never through a node or a label. Weight encodes importance: the main path is heaviest, and secondary paths are lighter or dashed. Use one arrowhead shape throughout: a solid triangle about 3 times as wide and 4 times as long as its line's stroke, so a heavier line gets a proportionally larger head. End the line at the base of the head so the stroke never shows past or beside the tip, and let the tip touch the edge of its target. Labels sit beside their connector with clear space, never on it. Nodes are plain rectangles; a decision may be a diamond.

#### Calculators and interaction

Treat interaction as evidence, not decoration. A calculator should make one model legible and let the reader test the assumptions that materially change the result.

Define one canonical state model: variables, fixed inputs, formulas, units, full precision, ranges, increments, defaults, display precision, and dependencies. One control owns each variable. Fixed parameters are not controls. Pre-render the default result. Update dependent outputs atomically from full-precision state, then format for display.

Keep the focal result, controls, and supporting outputs in one coherent tool. When using the calculator is the reader's main job, the working tool is the dominant object in the first viewport; do not delay it below oversized orientation copy or a sparse hero. Do not precede it with a ceremonial static version of the same answer or follow it with a default-scenario recap. Explain formulas, assumptions, bounds, or interpretation only when they help the reader trust or use the model.

Use native controls with visible labels, helpers only when needed, clear units, visible focus, and one concise live status. Preserve invalid entries and the last valid result rather than silently clamping or defaulting. Keep all controls and results usable by keyboard and screen reader.

With the standalone foundation, `.vbg-calculator` directly owns `.vbg-calculator-inputs` and `.vbg-calculator-output`; do not interpose a layout wrapper. A unit control uses this nesting so its label and helper stay outside the bordered field:

```html
<div class="vbg-field">
  <label class="vbg-label" for="rate">Flex commitment rate</label>
  <div class="vbg-unit-field">
    <input id="rate" type="number" value="8" />
    <span class="vbg-unit-suffix">%</span>
  </div>
  <p class="vbg-helper">From 4% to 12%.</p>
</div>
```

#### Motion and delight

Default to stillness. Never add auto-scrolling marquees, simulated typing cursors, or decorative pulsing status indicators. Add motion only when it explains a state change, preserves continuity, or confirms an action. Never gate reading behind animation, reveal every section on scroll, move imagery on hover, or add bounce, parallax, cinematic transitions, sound, or spectacle. Keep the base experience complete without motion and respect reduced-motion preferences.

For formal Vercel pages, create delight through unusually clear evidence or unusually low interaction friction: a comparison understood immediately, a calculator that makes a model obvious, or a customer-specific interaction that removes work. Do not manufacture personality with jokes, celebration, Easter eggs, decorative motion, or effects.

#### Media and icons

Use supplied screenshots, diagrams, customer media, or logos only when they are evidence or materially improve understanding. Never add stock imagery, decorative AI illustrations, abstract shapes, fake product screenshots, or mandatory hero media. Do not use icons as decoration or place them in colored tiles. Prefer text labels unless an established icon makes an action materially faster to recognize.

When an artifact needs a visual and none is supplied, show the product itself from supplied facts: the real command in a code block, a diff, or a diagram of the mechanism drawn as crisp vector shapes. Never invent interface states, terminal output, metrics, commands, flags, dates, or labels to fill a visual.

### Apply the canvas

Apply only the section that matches the artifact.

#### Documents: reports, proposals, briefs, benchmarks, calculators

A document is read alone and may be audited. It supports the executive path and the audit path, keeps prose near 60–68 characters, lets evidence use the full width, and follows the viewer's light or dark theme. Use the published stylesheet, its type roles, and its primitives unchanged. A document should not resemble a marketing campaign: no hero, no persuasion beyond the evidence, and no invented call to action.

Every completed document has the same Vercel authorship outcome. Existing Vercel projects implement the wordmark header and triangle footer with installed primitives; standalone pages use the exact shell below. Put the Vercel wordmark on the left of the header and the triangle logo on the left of the footer.

The header's right side may contain at most two sourced fields such as the customer, period, purpose, or confidentiality. Use sentence case. Do not invent metadata. Align the wordmark and metadata to the same baseline. Keep the footer quiet: triangle left, at most one sourced ownership or confidentiality line right. Separate both shell regions with spacing, not routine borders.

Keep preparation, audience, and document-state metadata in the masthead. Do not repeat it as a preamble between the masthead and the page-defining title.

When using the standalone CSS, preserve this direct-child order:

```html
<body class="vbg-report">
  <div class="vbg-shell">
    <a class="vbg-skip-link" href="#main">Skip to content</a>
    <header class="vbg-header">
      <div class="vbg-masthead">
        <span class="vbg-identity"><span class="vbg-wordmark" role="img" aria-label="Vercel"></span></span>
        <div class="vbg-document-meta">...</div>
      </div>
    </header>
    <main id="main">...</main>
    <footer class="vbg-footer">
      <span class="vbg-logo" role="img" aria-label="Vercel"></span>
      <span>...</span>
    </footer>
  </div>
</body>
```

The CSS supplies the masks and theme behavior. Do not substitute text, inline art, a decorative triangle, or a different logo treatment.

#### Marketing and launch pages

A visitor arrives cold and decides within seconds whether this is for them. The page makes what the product does unmistakable, proves it, and makes the next action obvious. It is still Vercel: neutral, typographic, and exact. Energy comes from scale, proof, and the product itself, never from adjectives or effects.

- **Opening.** The first viewport holds the page-defining headline, one supporting paragraph, and the primary action, all visible without scrolling at 1440 × 900 and at 390 × 844. A hero visual never takes the height the action needs. The headline says what the product does or what changes for the visitor in about eight words or fewer. Put proof in or directly under the hero: the real command, a view of the product, or the strongest sourced number.
- **Hero shape.** On desktop, use two columns: the headline in columns 1–7, and the paragraph, actions, and proof in columns 8–12. Use one centered column only for a short headline with nothing to set beside it. Never leave half the first viewport empty beside a left-aligned column.
- **Actions.** Show one primary and at most one secondary action in any view, as pill-shaped buttons: 40px tall in the hero, 36px elsewhere. Labels are sentence case and name the action, such as `Start deploying`, `Get a demo`, or `Read the docs`; use the labels the brief supplies. Repeat the same pair once in a closing section. Mark external links with ↗.
- **Chrome.** A 64px header with the wordmark on the left, at most five links, and the primary action on the right. The first link starts outside the wordmark's clear space, and no product or event name is attached to the wordmark. A quiet footer with the triangle. No document masthead metadata.
- **Scale.** Hero headline 64px on desktop and 40px on mobile at line-height 1, heading weight, and -0.06em tracking. Section headings 48 to 56px on desktop and 32px on mobile. Hero paragraph 18 to 20px in secondary text. Body 16px. A lone proof number may be 64 to 110px.
- **Layout.** Content up to 1400px wide with 24px side margins, 12 columns, and 24px gutters. Section padding 96 to 120px on desktop and 64px on mobile. Separate sections with space or one hairline, not alternating background bands. Present peer capabilities as a ruled grid, cells divided by hairlines with no card around each, or as rows, and give the most important capability more width than the rest.
- **Proof.** Show each number with its unit, population, and period on the adjacent line. State each proof point once at full scale; the hero may preview one number that a later section explains rather than repeats. Keep a required caveat beside its claim at readable size, not in a footnote block. Quote customers exactly, with attribution. Show customer logos only when supplied and approved, in monochrome.
- **Allowed here.** A sentence-case label above a section heading only where it adds information the heading lacks, never on every section; a hairline that fades at its ends; and layout grid lines drawn as structure behind a hero. Still rejected: all-caps tracked eyebrows, color gradients, glows, badge pills such as "New", icon tiles, and a card around every feature.
- **Build.** Put `.vbg-report` on the root for tokens, themes, and evidence primitives, omit `.vbg-shell` and the document masthead, and build the header, hero, sections, and pill actions as page-owned `vbg-custom-*` classes at the sizes above. Give every code block `max-width: 100%` and `overflow-x: auto`. The page follows the visitor's theme and must hold in both.

#### Slide decks

A deck supports a speaker. Each slide is seen for seconds, from a distance, while someone is talking. Design for the back of the room: fewer words, larger type, one point at a time. Anything the audience must study belongs in an appendix or a document, not on a slide.

- **Canvas.** 16:9. Design at 1920 × 1080 and keep every slide the same size. Keep a margin of at least 96px on every side, and one set of margins and column lines across the whole deck so titles, content, and footers never shift between slides.
- **Arc.** Setup, evidence, synthesis, then a close on the decision, next step, or question. Plan about 8 to 12 slides for a 15-minute talk and 6 to 10 for an executive decision. When the room must decide, state the conclusion first and give the ask its own slide at statement scale. Exact tables and method notes go in an appendix after the closing slide.
- **One point per slide.** The headline states the point as a sentence the speaker could say aloud, in sentence case, on at most two lines. The rest of the slide is the evidence for that sentence, never a restatement of it. If a slide needs more than about four short items or 40 words, split it. No paragraphs, and no speaker script on slides; put the script in presenter notes when the format has them.
- **Whole frame.** A slide is a fixed frame, not a page: size the content to the frame instead of letting it take its natural height. Build every slide as three rows: the headline on the top margin, a body that takes all the remaining height, and the footer on the bottom margin. The evidence spans at least two thirds of the body's height. Get there by scale, never by adding content: draw a chart, timeline, or diagram to the full height and width of the body, with its bars, rows, and labels sized up to match; let the rows of a table or comparison share the body's height; set a number, a short list, or a row of peers at the top of its size range. The sizes below are ranges, and the floor is for a full slide: when the body has room, use the top of the range. Evidence that covers less than half the body, whether it sits under the headline or floats in the middle with empty bands above and below, is too small. Make it larger, or drop the headline and set the point as a statement slide. If content does not fit at the floor sizes, split the slide.
- **Slide kinds.** Vary the kind with the content while holding the grid: title, statement, single number, evidence, comparison, quote, code, section break, closing. Do not make every slide a headline over a row of boxes.
- **Scale at 1920 × 1080.** Slide headlines 64 to 72px. A statement slide 96 to 112px. A single hero number 200 to 250px. Body and list text 32 to 40px. Chart labels, axis ticks, captions, table text, and supporting labels 28px or larger; split an appendix table across slides rather than shrinking it. Code is Geist Mono at 28px or larger: show only the lines that matter, and put before and after on separate slides when both will not fit at that size. Footer, slide number, and source lines 20 to 24px, and nothing smaller appears on a slide. Headlines use heading weight and -0.06em tracking; text above 96px and large numerals use -0.02em to -0.04em. Scale every size with the canvas on other dimensions.
- **Authorship.** The title slide carries the wordmark. Every other slide carries one small triangle alone in the same corner of a quiet footer; the deck title and slide number, if shown, sit together in the opposite corner. Never show two marks on one slide, and never repeat a document masthead.
- **Theme.** Use black with white type for a stage, a dim room, or a keynote, and white for a bright room, a shared screen, or a deck that will be read or printed. When the setting is unknown, use black. One inverted slide may mark a deliberate turn such as a section break or the ask. Vercel decks are black, white, and gray; add an accent only when it carries meaning.
- **Evidence.** One chart or comparison per slide, with about six marks at most, direct labels, and the unit and basis in one caption line. Simplify the chart for the room and keep exact values in the appendix. Keep the caveat that changes interpretation on the same slide as its claim.
- **Build.** For an HTML deck, put `.vbg-report` and `data-theme="dark"` or `data-theme="light"` on the root for tokens, omit `.vbg-shell`, and build each slide as a page-owned fixed frame at the sizes above. Slides are still; reveal in steps only to pace an argument.

#### Fixed graphics: social cards, link previews, title cards

A graphic is glimpsed small, in a feed, beside competing content. It carries one statement and the Vercel mark. Remove everything else.

- **One message.** One headline, or one number with its label, or one quote with its attribution. If a second idea is needed, make a second graphic. Use only supplied facts; never add a command, date, label, or product detail the source does not contain.
- **Canvas.** Use the exact pixel size requested; a link preview is 1200 × 630. Keep a margin of about 5% of the width, 60 to 64px at 1200, and keep all content inside it.
- **Scale at 1200px wide.** Headline 64 to 96px: use the largest size at which it fits inside the margins in three lines or fewer, at line-height 0.95 to 1.05 and -0.06em tracking, in heading weight or up to 600 when it must read at thumbnail size. Balance the lines and never leave one word alone on the last line. Secondary line 28 to 40px. Nothing below 24px. A lone number may fill up to half the height, at -0.02em tracking. Scale every size with the canvas width, and check at one third size that the message reads and its word spaces stay open.
- **Mark.** The wordmark sits top-left on the margin at about 14% of the canvas width, 170px at 1200. Use the triangle alone only on a graphic too small to hold the wordmark. Nothing sits beside it: name the product or section in the message, not next to the mark.
- **Surface.** One solid neutral background: white, `#FAFAFA`, `#171717`, or black, with type in the primary text color for that background. No photography, gradient, glow, texture, accent color, invented interface, or decorative grid.
- **Composition.** Left-align. The mark anchors the top margin and the message anchors the bottom margin or sits directly beneath the mark. The message is the only content, so let it span most of the width; if it uses less than half the canvas, the type is too small. On a square or tall canvas, size the message to fill the height below the mark instead of leaving an empty band between them.
- **Sets.** Graphics made together share one background, one margin ratio, one mark position and relative size, and the same type roles, even when their dimensions differ.
- **Build.** For HTML that will be captured as an image, put `.vbg-report` and a fixed `data-theme` on the root for tokens, omit `.vbg-shell`, and build each graphic as a page-owned fixed frame at its exact pixel size.

### Inspect and revise privately

Render the actual result when tooling exists, at the size it ships at: pages at desktop and mobile widths in both themes, every slide at its fixed canvas, and every graphic at its pixel size and again at one third scale. Inspect the first viewport, full page, and both light and dark themes. Also verify responsive reflow before handoff, but do not expose an evaluation matrix or critique report unless the user asks for one.

Review in this order:

1. **First read:** Is Vercel authorship immediate? If the reader saw only the first viewport, would they remember the central relationship, decision, or tool rather than only the title or mood?
2. **Canvas fit:** Would a deck read from the back of a room, with one point per slide and nothing below the size floor? On every slide, does the evidence span at least two thirds of the height between the headline and the footer, and is anything still at its minimum size while the slide has room? Does a marketing page show its headline, action, and proof in the first viewport? Does a graphic carry one statement that survives at one third size? Did the chrome, density, or type scale of another canvas leak in?
3. **Language:** Can the least specialized named stakeholder explain the answer after reading the headings and captions? Is every unfamiliar term defined in plain words? Did simplification preserve every material qualifier and avoid broader claims than the source supports? Does the methodology describe the chosen method and its limits rather than an execution diary?
4. **Composition:** Is there one dominant object? Does each section advance the argument? Is any empty space accidental?
5. **Typography:** Are roles consistent, peer values equal, baselines aligned, prose readable, gutters unmistakable, and vertical rhythm relational rather than uniform? Does each visible gap have one owner? Can you name the relationship behind every vertical distance, and is every heading closer to its own content than to the block above it?
6. **Evidence:** Does geometry prove the claim? Are chart marks square, is every annotation centered on its mark, does every arrow sit centered between what it joins, and do all arrowheads match? Do repeated rows share exact label, plot, value, and annotation grid lines? Are tables full width? Do headers match the alignment of representative cells in every column? Does a short row label wrap while another column has room? Does a repeated category waste a column? Is any default audit subset neutral and declared? Are chart labels clear? Is anything repeated without a new reader task?
7. **Restraint:** Can any surface, border, pill, icon, label, color, paragraph, or section be removed without losing meaning, affordance, or rhythm? If yes, remove it.
8. **Themes and reflow:** Do light and dark have equivalent hierarchy and contrast? Does the page recompose without overflow or character-level wrapping? At 390px wide, is any table, command, or code block cut off instead of scrolling inside its own box?
9. **Trust and access:** Are semantics, focus, labels, text alternatives, sources, caveats, and interaction behavior sound?

Fix the highest-impact systemic defect, render again, and repeat until no known material visual or usability issue remains. Keep this work internal. Deliver the requested implementation, not a score, process diary, comparison log, or self-critique.

## Reject generated-design reflexes

Do not ship any of these recognizable defaults:

- All-caps or tracked eyebrows, kickers, overlines, and decorative numbered section labels.
- Em dashes.
- Decorative gradients, glows, blobs, stripes, textures, glass, or ornamental shadows.
- Generic centered hero copy followed by a card grid.
- Repeated metric boxes when one composed relationship would be clearer.
- A badge, pill, or rounded capsule for ordinary metadata, chart annotations, or editorial labels.
- Cards nested inside cards, or borders used to repair weak hierarchy.
- A dark rounded rectangle around every chart or calculator.
- Arbitrary icon tiles, oversized icons, or mixed icon styles.
- Tiny muted prose, arbitrary font sizes, inconsistent peer values, or misaligned baselines.
- A narrow table floating inside a wide section, or a wide table compressed into broken words.
- Decorative charts, redundant visualizations, legends that replace direct labels, or color without meaning.
- Repeated full-width bars that do not share a scale or encode a visible difference.
- Identical section silhouettes across unrelated reader questions.
- Repeated recommendation, summary, rationale, and conclusion sections that say the same thing.
- Authoring-process narration such as how the page was organized, why a representation was chosen, or how source fields were renamed. Keep concise interpretive captions that state an evidence-led takeaway or limitation.
- Visible theme controls, print-only UI, stock imagery, fake screenshots, or decorative brand marks.
- The word Vercel typed beside a drawn triangle in place of the real mark.
- A product, team, or event name set beside the mark as an improvised lockup.
- Rounded bars, columns, tracks, or legend swatches in a chart.
- Arrowheads that differ in size or shape, sit off their line, or let the stroke show past the tip.
- Invented commands, interface states, dates, labels, or metrics added to fill a visual.
- Hype words, rhetorical questions, and rebuttal cadence.
- A report cut into slides: small type, paragraphs, a masthead on every frame, or a table the room cannot read.
- A slide whose content is small and floats in the frame, with empty bands above and below it or an empty lower half.
- A headline over a row of equal boxes, repeated slide after slide or section after section.
- A marketing page that reads as a memo, or a document that reads as a campaign.

When you catch one of these, rewrite the element so it is no longer needed; do not shrink, mute, or restyle it.

Do not compensate for avoiding these defaults by producing a sterile anti-design template. Vercel restraint is precise hierarchy, excellent typography, clear evidence, strong alignment, and deliberate tension. It is not merely black, white, thin rules, and large empty margins.

## Foundation values

Use these values when the stylesheet cannot load, and for the page-owned sizes a canvas section names. They are the same system the stylesheet implements; never mix them with another palette or scale.

- **Type families.** Geist Sans for everything except code and identifiers; Geist Mono for those. Both are on Google Fonts. Fall back to the system sans-serif and monospace.
- **Weights.** Regular 400 for body, 450 for headings, 500 for labels and emphasis, 600 sparingly.
- **Heading scale, size over line-height in px.** 72/72, 64/64, 56/56, 48/56, 40/48, 32/40, 24/32, 20/26, 16/24. Tracking is -0.06em from 40px to 96px, -0.04em at 32 and 24px, and -0.02em below. Above 96px, and for large numerals at any size, use -0.02em to -0.04em so word spaces and digits stay open.
- **Text scale.** 20/36 and 18/28 for hero and lede text, 16/24 body, 14/20 compact, 13/18 labels and metadata.
- **Light theme.** Background `#FFFFFF`, secondary background `#FAFAFA`, primary text `#171717`, secondary text `#4D4D4D`, hairline `#EAEAEA`.
- **Dark theme.** Background `#000000`, primary text `#EDEDED`, secondary text `#A1A1A1`, hairline `#2E2E2E`.
- **Contrast surface.** `#171717` with text `#EDEDED` and secondary text `#A4A4A4`.
- **Spacing.** A 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, then 96 and 120 for section and slide margins.
- **Shape.** Radius 6px for controls and 8px for surfaces. Pill radius only for marketing actions. Hairlines are 1px.
- **Marks.** Use the downloadable logotype files above in the variant that matches the background.

## Use the published CSS API

Put `.vbg-report` on the root of every HTML artifact; it supplies the tokens, themes, and primitives. Wrap standalone documents in `.vbg-shell`; marketing pages, decks, and graphics omit the shell and its masthead and footer. Without a `data-theme` attribute the root follows the system theme; set `data-theme="light"` or `data-theme="dark"` on the root to fix the theme of a deck or graphic. Use semantic HTML and only the primitives earned by the material.

The generator-facing shell and layout classes are:

`vbg-skip-link`, `vbg-header`, `vbg-masthead`, `vbg-identity`, `vbg-wordmark`, `vbg-document-meta`, `vbg-recipient`, `vbg-state`, `vbg-date`, `vbg-confidentiality`, `vbg-context`, `vbg-opening`, `vbg-opening-claim`, `vbg-opening-proof`, `vbg-opening-context`, `vbg-section`, `vbg-chapter`, `vbg-reading`, `vbg-flow`, `vbg-stack`, `vbg-cluster`, `vbg-grid`, `vbg-split`, `vbg-band`, `vbg-span-4`, `vbg-span-5`, `vbg-span-6`, `vbg-span-7`, `vbg-span-8`, `vbg-span-12`, `vbg-footer`, `vbg-logo`.

The generator-facing type and evidence classes are:

`vbg-title`, `vbg-display`, `vbg-heading-24`, `vbg-heading-20`, `vbg-heading-16`, `vbg-lede`, `vbg-label`, `vbg-meta`, `vbg-caption`, `vbg-mono`, `vbg-numeric`, `vbg-visually-hidden`, `vbg-note`, `vbg-formula`, `vbg-sources`, `vbg-stat-strip`, `vbg-stat`, `vbg-stat-label`, `vbg-stat-value`, `vbg-stat-detail`, `vbg-comparison`, `vbg-table-wrap`, `vbg-chart`, `vbg-chart-header`, `vbg-chart-viewport`, `vbg-legend`, `vbg-bar-comparison`, `vbg-bar-list`, `vbg-bar`, `vbg-bar-label`, `vbg-bar-value`, `vbg-bar-track`, `vbg-bar-fill`.

The generator-facing calculator classes are:

`vbg-calculator`, `vbg-calculator-inputs`, `vbg-calculator-output`, `vbg-control-group`, `vbg-field`, `vbg-unit-field`, `vbg-unit-prefix`, `vbg-unit-suffix`, `vbg-helper`, `vbg-error`, `vbg-range-ends`, `vbg-range-min`, `vbg-range-max`, `vbg-result-group`, `vbg-result`, `vbg-result-label`, `vbg-result-value`, `vbg-result-detail`, `vbg-button`.

Use these primitives according to their semantic names. A `.vbg-stat-strip` owns peer `.vbg-stat` blocks with label, value, and optional detail. A `.vbg-table-wrap` directly owns one semantic table. A `figure.vbg-chart` owns its header, focusable viewport with inline SVG, caption, and optional legend. A `.vbg-calculator` keeps its results, inputs, and output group in one coherent subtree. Do not interpose decorative wrappers or restyle foundation controls.

Use the exact public child names. Do not invent synonyms such as `vbg-stat-note` for `vbg-stat-detail`:

```html
<div class="vbg-stat-strip">
  <div class="vbg-stat">
    <p class="vbg-stat-label">Visitors</p>
    <p class="vbg-stat-value">122,580</p>
    <p class="vbg-stat-detail">June 17 to August 3</p>
  </div>
</div>
```

Treat only the listed names and visualization names below as the public API. If none fits, use semantic HTML plus a page-owned `vbg-custom-*` or `vbg-viz-*` hook; never inspect the CSS for internal selectors, guess a `vbg-*` class, or extrapolate a name from another primitive.

Published visualization classes include `vbg-chart-axis`, `vbg-chart-gridline`, `vbg-series-stroke`, `vbg-series-fill`, `vbg-data-point`, `vbg-chart-direct-label`, `vbg-chart-value`, `vbg-chart-annotation`, `vbg-chart-annotation-line`, and `vbg-series-1` through `vbg-series-6`. Combine the fill or stroke role with a numbered series class; never synthesize names such as `vbg-series-fill-1`. Use `vbg-custom-*` only for local layout geometry and `vbg-viz-*` only for non-text visualization marks. Never apply custom visualization classes to SVG text.

Page-owned CSS may read only these public token families:

- Surfaces and text: `--vbg-surface-primary`, `--vbg-surface-secondary`, `--vbg-surface-contrast`, `--vbg-text-primary`, `--vbg-text-secondary`, `--vbg-text-on-contrast`, `--vbg-text-on-contrast-secondary`.
- Borders and state: `--vbg-border-subtle`, `--vbg-border-default`, `--vbg-border-strong`, `--vbg-border-on-contrast`, `--vbg-focus`, `--vbg-color-info`, `--vbg-color-success`, `--vbg-color-warning`, `--vbg-color-error`.
- Data: `--vbg-chart-1` through `--vbg-chart-6`.
- Rhythm and shape: `--vbg-space-1`, `--vbg-space-2`, `--vbg-space-3`, `--vbg-space-4`, `--vbg-space-5`, `--vbg-space-6`, `--vbg-space-8`, `--vbg-space-10`, `--vbg-space-12`, `--vbg-space-16`, `--vbg-radius-small`, `--vbg-radius`.
- Type size: `--vbg-type-display`, `--vbg-type-page-title`, `--vbg-type-title`, `--vbg-type-section`, `--vbg-type-subsection`, `--vbg-type-lede`, `--vbg-type-body`, `--vbg-type-compact`, `--vbg-type-label`, `--vbg-type-metadata`.
- Type weight and leading: `--vbg-weight-regular`, `--vbg-weight-heading`, `--vbg-weight-medium`, `--vbg-weight-semibold`, `--vbg-leading-body`, `--vbg-leading-compact`, `--vbg-leading-caption`, `--vbg-leading-display`, `--vbg-leading-page-title`, `--vbg-leading-title`, `--vbg-leading-section`, `--vbg-leading-subsection`, `--vbg-leading-lede`.

Use the exact names with `var()`. Never invent, alias, or redeclare a `--vbg-*` token. Prefer `currentColor`, `inherit`, or `transparent` when a custom mark needs no distinct semantic role. Every custom `font-weight` uses a published weight token.

## Accessibility and responsive behavior

Use landmarks, one descriptive `h1`, ordered headings, a skip link, native controls, semantic tables, figures and captions, accessible names, visible focus, and text alternatives. Meet WCAG AA and never rely on color alone. Treat source order as reading order.

Do not conceal page overflow. Give grid and flex children `min-width: 0`; reflow before shrinking. Preserve readable type and control sizes. Short comparisons may stack; long ledgers may scroll locally when reordering and simplification cannot preserve lookup. The page must remain usable in light and dark and across desktop and narrow screens without a visible theme switcher. On a narrow screen a table, code block, or command scrolls inside its own container with its content intact; the page or a parent never clips it. Slides and graphics keep real text in reading order, sufficient contrast for their fixed theme, and a text alternative for every chart.

The target is Vercel judgment, not Vercel decoration.

---

## 来源与更新

- 原始地址：https://vercel.com/design.dark.md
- 抓取日期：2026-12-11（文档内声明 version 2.3.0）
- 检查更新：`curl -sL https://vercel.com/design.dark.md -o /tmp/design.new.md && diff -u design.dark.md /tmp/design.new.md`
- 本节的来源记录由本地维护，覆盖文件时请重新补回。
