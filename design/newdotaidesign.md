# dotai design system

Revision: 3 December 2026. Supersedes the earlier cyan/fuchsia specification. Current application baseline: Image Reading Academy v0.4.0. Rules below extend the documented Academy design to future dotai tools; extensions are design requirements, not claims of implementation.

## Direction

Give dotai the space of an editorial site and the precision of an instrument. Use near-white surfaces, dark type and a single circular form that appears to have been pressed into the page. Let the original stacked lowercase dotai wordmark, with its offset outline and filled oval, carry the identity even when the artwork disappears. Use the supplied logo artwork, not a typeset approximation.

The homepage gives people a sense of how dotai approaches AI. The directory helps them choose a tool. Inside a tool, the material they are working with takes precedence. Across all three, the design should make it easy to see where you are, what you can do and what the system has done with your input.

## What to take from the references

| Reference | Principle | Application in dotai |
| --- | --- | --- |
| Simone Marcarino portfolio | Quiet type and strong asymmetry leave room for one elaborate form. | Align copy left. Crop an original printed circle at the edge of a feature or essay. Build any pattern from dotai's own marks or credited material. |
| Abstract page with broad curves | Cropping changes the apparent scale of a shape. Small navigation can coexist with large artwork. | Let an oversized circle extend beyond its artwork container. Keep navigation and reading surfaces clear of the tonal shifts. |
| Abstract page with soft circular impressions | A slight shift in tone can suggest depth without an outline. | Use pale impressions on About or editorial pages, where there is room to look. Keep forms, navigation and text on flat surfaces. |
| Rotate° | One circular impression can organise a whole opening screen. | Build an original off-centre dot impression for dotai. Anchor headline and actions to the page grid. |

## The dot

The dot has distinct jobs at different scales.

| Scale | Form | Use |
| --- | --- | --- |
| Identity | Original stacked wordmark; compact solid ink dot where appropriate | Masthead and tool header. Use the dot alone for the favicon and compact app icon. |
| Location | Solid functional teal dot, 6 px, paired with an active label | Current tool or step. Also use clear text, weight or an underline and expose the current item programmatically. Position the dot inside the link's hit area. |
| Composition | Large circle in shallow relief | Homepage and selected landing pages. Use one dominant circle per opening composition. Place it in a separate artwork layer. |
| Editorial | Hard-edged printed or patterned circle | Essays, the Academy and selected tool covers. Use halftone, line work or scans with a source the team can name and credit. |

Keep the mark circular at all sizes. At 16 px, render a 10 px ink circle on paper and check that the edge stays crisp. Loading, errors and success use labels with optional icons. Reserve the small functional teal dot for location so its meaning stays legible.

## Colour and surfaces

| Token | Value | Use |
| --- | --- | --- |
| Paper | #FCFCFB | Page background |
| White | #FFFFFF | Inputs and reading surfaces |
| Relief | #E3E3E0 | Artwork field and broad section breaks |
| Ink | #191919 | Headlines, body text, primary actions |
| Muted ink | #3D3D3A | Captions, labels and secondary text |
| Rule | #C8C8C4 | Decorative dividers |
| Control edge | #525250 | Input and outlined button boundaries |
| Functional teal | #007D74 | Current location, focus, readable accents |
| Decorative teal | #00F2DE | Non-essential graphic accents, never small text on paper |
| Error | #9E2424 | Inline errors with specific text |

Use paper, white and ink for most screens. Functional teal gets the recurring accent role. Decorative teal is confined to non-essential graphic elements. Fuchsia, gold and legacy cyan are retired. Keep colour out of the homepage relief itself. Use a solid ink primary button with white text. Underline inline links. Keep soft shadows within artwork. Use visible borders to define controls and a 2 px teal focus outline with a 3 px offset.

## Type and layout

Use Instrument Sans with a system sans fallback. Use regular and semibold weights. Keep the brand lowercase and interface labels in sentence case. Set titles close and body copy comfortably spaced.

| Role | Size | Line height |
| --- | --- | --- |
| Home headline | 40–84 px, fluid | 1.02 |
| Page title | 32–56 px, fluid | 1.10 |
| Section title | 24–32 px | 1.18 |
| Reading copy | 17–19 px | 1.60 |
| Interface copy | 16 px | 1.45 |
| Caption and metadata | 14 px | 1.45 |

Use a 12-column grid from 1024 px, 8 columns from 768 px and 4 below that. Set a 1440 px content ceiling and 20–72 px fluid side gutters. Use a spacing scale of 4, 8, 12, 16, 24, 32, 48, 64 and 96 px. Keep long copy to about 65 characters per line. Use square artwork edges and a 4 px radius for everyday controls. Leave generous space around artwork and keep lists, forms and repeated controls compact.

## Homepage

1. Use a horizontal header with the dotai wordmark on the left and Tools, Academy and About on the right. On narrow screens, use a text-labelled Menu if the links stop fitting comfortably.
2. Place the opening copy in approximately five columns, with a relief circle occupying the right-hand field. Place the original stacked logo inside the relief. Give the artwork a 360–640 px diameter on wide screens. Start with a pale circle and one directional inset shadow, soft enough to suggest pressure on paper. Crop the circle within its field. Keep type and actions on paper.
3. Use a short headline, one specific sentence and one primary action. Candidate copy is "Tools for thinking with AI." Follow with "dotai builds tools for looking closely, asking better questions and working with the material you bring." Use "Explore tools" as the action.
4. Follow with a directory preview using ruled rows. Each row gives the tool name, one plain-language task and a link. For example, Design Decode can lead with "Read an image through disciplinary lenses."
5. Give the Academy and editorial work space further down. A patterned circle belongs here when its marks have a relationship to the subject. Keep the footer compact and useful.

On phones, show the heading and action before the artwork. Keep the relief roughly 180–260 px across and let it crop horizontally within its frame. Avoid a full-viewport hero. Give the visitor a path into the directory before asking them to scroll through a large image.

## Directory, Academy and tool screens

| Surface | Layout | Interaction |
| --- | --- | --- |
| Tools | Ruled list with name, task and link. Stack metadata below the title on phones. | Start with the list. Add search or filters when the number of tools warrants them. Write task descriptions that distinguish the tools. |
| Academy | Editorial list with image-led entries where the image is part of the learning material. | Keep captions and credits with the image. For Image Reading Academy, give the image the first substantial space on the page. |
| Tool workspace | Compact header, title, working area and visible action. Add a second column only when there is material worth seeing alongside the input. | Put the starting action within reach. Keep previous input available on an error and make retry explicit. |
| Image Reading Academy | One image and the current prompt. Use side-by-side panels when each can retain a readable width. | Keep visual observation and hints in the first stage. Bring in wider context and keywords in the second. Show the step in text alongside the current dot. |

Use bordered, explicitly labelled inputs. For an upload, name the accepted formats, explain what happens to the image where relevant and provide a way to remove or replace it. For waiting states, say what the tool is doing. For outputs that include AI interpretation, show the user's source material and label the interpretation. Surface references or evidence where the tool provides them.

## Motion, access and performance

Use restrained scroll and pointer parallax on the landing hero and a fixed relief orb with layered scroll depth in the tool workspace. Keep motion decorative, bounded and independent of reading or controls. Disable parallax and fixed-depth motion under `prefers-reduced-motion: reduce`; use a static composition on constrained devices. Use 120–180 ms transitions for hover and focus feedback. Respect reduced-motion preferences. If an abstract image contributes only atmosphere, hide it from assistive technology. Keep link and button targets at least 44 px in both dimensions, with visible keyboard focus and an order that follows the layout.

Start with CSS for a plain circle and use a compressed static image for a textured editorial crop. Render the first view without waiting for animation or heavy assets. Reserve image dimensions to avoid layout shifts. Use a single font family with a fallback that keeps copy readable while the font loads.

## First implementation checks

- At 320, 768 and 1440 px, the headline, action and first tool link are readable and reachable without horizontal scrolling.
- With editorial artwork disabled, the wordmark and dot still identify dotai, and every action and current location remains clear.
- With keyboard input alone, every control is reachable, focus is visible and the current step has a text label.
- Validate 4.5:1 contrast for body text and 3:1 for required control boundaries and focus indicators against adjacent surfaces. Check these again if a surface colour or state changes.
- Walk through Image Reading Academy on phone and desktop, including upload, the two reading stages, an error and a retry. The image and input stay in view or remain easy to return to.


## Brand assets and implementation tokens

Use `public/logo.svg` and `public/favicon.svg` from the project where available. Preserve the original stacked artwork's proportions, internal negative space and offset outlines. Do not redraw it with a generic font. Use a transparent asset over the relief; avoid a visible white rectangle. Keep the small dot distinct from the full wordmark. Provide meaningful alternative text for the identity and hide redundant decorative repetitions.

```css
:root {
  --paper: #FCFCFB;
  --white: #FFFFFF;
  --relief: #E3E3E0;
  --ink: #191919;
  --muted-ink: #3D3D3A;
  --rule: #C8C8C4;
  --control-edge: #525250;
  --teal-decorative: #00F2DE;
  --teal-functional: #007D74;
  --error: #9E2424;
  --font-sans: "Instrument Sans", system-ui, sans-serif;
  --control-radius: 4px;
}
:focus-visible {
  outline: 2px solid var(--teal-functional);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .parallax-layer { transform: none !important; transition: none !important; }
}
```

The CSS is a reference contract, not a drop-in replacement for existing selectors. JavaScript-driven motion must also respect reduced-motion preferences. Decorative teal must not be the sole carrier of information. Verify contrast for every actual foreground/background pairing; the documented AAA ink-on-paper pairing does not establish whole-site AAA compliance.

## Image Reading Academy: learning workspace

The image is the primary learning material. Keep it visible or easy to revisit while answering questions. Use a compact progress label, not a dominant progress dashboard. On desktop, place the image beside the active reading task; on mobile, stack the image before the task and provide a clear return-to-image action. Preserve aspect ratio and provide zoom where detail matters. Avoid cropping evidence.

| Stage | Visual and interaction requirement |
| --- | --- |
| Upload and optional context | Explicit labels, replace/remove actions, clear image handling information |
| Lens screening | Show applicable lenses with their disciplinary names and concise descriptions |
| Guided questions | Readable question and answer fields; hints adjacent to their question |
| Rating | Ten-star scale with numeric equivalent and one-line feedback |
| Scholar insight | Reveal only after rating; give the text generous reading space and retain the image |
| Keyword check | Exactly three selections; explain the irreversible selection rule before interaction |
| Final score | Show reading quality (70%) and keyword accuracy (30%) distinctly; display final score and stars |
| Lens completion | Automatic completion; clear action to explore another lens |
| Session completion | Certificate when eligible, or session report with mentor feedback and scope of improvement |

Keep all six lenses visually equal: Visual Analysis, UX, Semiotics, Iconography, Product and Cultural Analysis. Visual Analysis and Semiotics are always available; the other lenses depend on applicability. UX and Product are excluded for flat graphic design. Do not use six competing accent colours. Use names, text and consistent structure to differentiate disciplines.

## Assessment and recognition

Use a consistent 0–10 star scale across interface, report and certificate. Provide a text equivalent for assistive technology and avoid relying on filled stars alone. Distinguish the initial reading rating from the final weighted score. Do not invent rounding or aggregation rules; use the implemented scoring contract.

The Eye Index is a provisional six-dimensional profile (0–100 per dimension): Visual Observation, UX Awareness, Semiotic Reading, Material Awareness, Cultural Analysis and Iconographic Analysis. Prefer labelled horizontal bars or an accessible table. Do not depict unexplored dimensions as zero unless that is the documented scoring rule.

Ninja and Trainee badges are separate from certification. The documented reading-evaluation thresholds are 65+ for Ninja and 25–64 for Trainee. The Image Reader Ninja certificate requires at least three completed lenses, 4+ stars in every lens and 5+ overall. Explain unmet criteria in text and provide access to the mentor report. Avoid celebratory motion, leaderboards, streaks and reward loops.

## Enterprise and institutional pages

Use the same masthead, typography and restrained relief composition. Present the institutional proposition through specific applications: curriculum integration, challenge libraries, archive-based reading, custom analytical lenses, faculty-led cohorts and branded certification. Distinguish offerings from deployed partnerships. Use one clear enquiry action and readable descriptions rather than a sales dashboard. Institutional branding may coexist with dotai, but must not obscure the reading interface or alter assessment semantics.

## Editorial and PDF system

Apply the same ink-on-paper identity to pitches, audience strategies, mentor reports and certificates. Use the original logo, large left-aligned titles, a cropped relief circle on the cover, fine rules, generous margins and consistent page numbering. Use functional teal for readable labels, stage numbers and diagram emphasis; decorative teal for limited graphic fields. Keep diagrams legible in greyscale. Retire fuchsia in new editions.

Pitch documents may use landscape pages and asymmetric compositions; learner reports prioritise printable reading order and adequate space for feedback. Certificates remain visually separate from playful badges. Include source links, image credits and qualifications where applicable. Embed fonts when available; use the documented system fallback otherwise. Never represent illustrative examples as live outputs or proposed features as implemented ones.

## Additional release checks

- Confirm all legacy cyan, fuchsia and gold accent usages have been migrated, including exports and focus states.
- Check original logo proportions at masthead, cover and favicon sizes.
- Test motion with reduced-motion enabled, touch input and keyboard-only navigation.
- Test long questions, hints, scholar insights, keyword selection, incomplete sessions and certificate eligibility.
- Verify ten-star values and score labels agree across interface, report and certificate.
- Check PDF page breaks, readable diagrams, working links and image credits.
- Test at 320, 768 and 1440 px and at 200% zoom; avoid clipped content and horizontal scrolling.

## Migration boundary

This specification preserves the earlier editorial grid and typography guidance while adopting the 3 December Academy README palette, motion and assessment changes. Workspace layout details, export styling and enterprise presentation rules are proposed cross-product standards. Validate against the actual repository before claiming implementation. Preserve product-specific workflows rather than forcing every dotai tool into the Academy's learning sequence.
