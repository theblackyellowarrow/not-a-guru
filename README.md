# Not a Guru

A Vite + React app for project framing, process review, and design critique.

## White paper (practitioner note)

### Abstract

Not a Guru is a lightweight critique interface designed to help a user move from vague intent to defensible design work. It targets three recurring situations: early framing, process review, and final critique. A short triage chat on the landing screen routes a returning user toward the right flow. The system is deliberately opinionated: it biases toward clarity, evidence, and identification of weak assumptions rather than motivational coaching.

### Research motivation and scope

Design work fails in predictable ways: problem statements drift away from evidence, solutions harden too early, and final outputs are defended by aesthetic preference rather than traceable constraints. Not a Guru is built as an intervention at three points in the lifecycle:

- Framing: make the problem statement and success criteria explicit before solutioning.
- Process: connect artefacts to their underlying research and reveal missing work.
- Final: critique execution against desirability, viability, feasibility, inclusion, and long-term cost.

This is not a diagnostic instrument and does not claim ground-truth evaluation. It is a structured conversation tool intended to increase the quality of reasoning and documentation.

### Interaction model

The user lands on a screen that asks for a username (the "ninja name") and offers a short triage chat with NG. NG keeps asking one sharp question per turn until it can place the user, then emits a routing marker. From there the user picks a flow explicitly (or accepts the routed one), and the chosen flow runs as a single stage-by-stage chat. The system maintains a local thread history (stored in the browser) and uses a server-side OpenAI proxy to produce responses. The UI is intentionally sparse and sharp to keep attention on content rather than interface novelty.

The critique style is:

- Direct and compact.
- Evidence-seeking: "What supports this claim?"
- Assumption-tracing: "What must be true for this to work?"
- Exclusion-aware: "Who is missing? What costs are externalised?"

### Mode definitions

1. Build a Problem Statement (`start_project`)
   - Stages: Raw Idea -> Problem Statement -> Solution.
   - Objective: turn a raw idea into a defensible problem statement and a bounded solution direction.
   - Method: keep the user on a single stage at a time and end with one precise next question.

2. Design Process Critique (`process_review`)
   - Stages: Framing Check -> Process Trace -> Evidence Tension.
   - Objective: critique process artefacts by tracing outputs back to research quality and coherence.
   - Method: upload documents (PDF/DOCX/images). The critique highlights missing links (claims without evidence, unexplained leaps, thin stakeholder mapping). The tone starts warm and becomes progressively tougher as the conversation progresses.

3. Final Roast (`final_review`)
   - Stages: Framing Alignment -> Output Critique -> Trade-off Audit.
   - Objective: critique a final design as a situated artefact with trade-offs.
   - Method: upload framing docs plus final assets. The critique checks alignment first, then critiques desirability/viability/feasibility/inclusion/ethics.

Each flow advances through its stages via stage markers emitted by the model. When a stage is complete, the assistant ends its reply with a marker line (for example `### PROBLEM_STATEMENT_READY`); the app strips the marker from the rendered text, records the stage boundary, and triggers a structured score for that stage. When every stage across all three flows has been scored, the user can download a dotai "Design Ninja" certificate with the stage scores and a derived rank.

The score is a single model's judgement, not a measurement. It is a critique aid meant to steer the next question, not an authoritative grade.

### Data handling and threat model (practical)

- The OpenAI API key is never shipped to the browser. The frontend calls a serverless proxy at `api/openai.js`.
- The proxy pins the model server-side (it ignores any model the client sends) and caps the output token budget.
- The proxy applies best-effort per-IP rate limiting and, when `ALLOWED_ORIGINS` is set, an origin allowlist.
- Threads are stored in `localStorage` for convenience; they are not encrypted at rest in the browser.
- Uploads are processed client-side into either base64 (images) or extracted text (PDF/DOCX) before being sent to the proxy.

Risk notes:

- If you paste confidential material, it will be sent to the configured model provider. Do not use this for regulated or sensitive data without a proper policy review.
- Browser storage is not a secure vault. Anyone with local access to the device profile can read `localStorage`.
- The proxy is unauthenticated by design (it is a public frontend). Rate limiting is per function instance, so on a serverless platform it is a deterrent, not a hard guarantee.

### Performance notes

PDF and DOCX parsing libraries are lazy-loaded so the initial page load stays lean.

### System architecture (implementation notes)

At runtime, the system is a single-page app plus a serverless proxy:

- Frontend: Vite + React. Conversation threads persist in `localStorage`.
- Proxy: `api/openai.js` translates the app's message structure into OpenAI Responses API requests, keeping `OPENAI_API_KEY` on the server. It pins the model server-side, caps output tokens, rejects oversized payloads, and applies per-IP rate limiting.

Data flow:

1. User enters a message (and optionally attaches a file).
2. The browser normalises message parts and (for PDFs/DOCX) extracts text locally.
3. The browser POSTs to `/api/openai` with the current context window.
4. The proxy calls `https://api.openai.com/v1/responses` and returns the response.

This architecture is intentionally minimal. It optimises for deployability on Vercel and for keeping credentials server-side.

### Evaluation (what "good" looks like)

Not a Guru is best evaluated by whether it improves the quality of work produced, not by whether it produces agreeable conversation. Practical indicators:

- The user ends a framing session with a concrete problem statement and constraints.
- Process review highlights specific missing evidence or weak links between artefacts.
- Final critique names trade-offs with clear rationales (not vibes).

### Limitations

- The system cannot validate factual claims in uploaded documents without external verification.
- Browser storage is convenient, not secure.
- Model outputs can be wrong; the tool is a critique aid, not an authority.

## What this project includes

- A React UI split into focused components
- A landing-screen triage chat that routes users to a flow
- Local thread persistence with `localStorage`
- PDF, DOCX, and image ingestion
- Model-emitted stage markers with structured per-stage scoring
- A downloadable dotai Design Ninja certificate
- A server-side OpenAI proxy at `api/openai.js` (model pinning, token cap, rate limiting)
- GitHub Actions for CI
- The dotai ink-on-paper design system with brand assets (`logo.svg`, `favicon.svg`, `og.png`)

## Design system and brand

Not a Guru follows the dotai ink-on-paper design system. The authoritative guide is `design/newdotaidesign.md` (the earlier `dotaitooldesign.md` has been superseded).

- **Palette:** Paper `#FCFCFB`, White `#FFFFFF`, Relief `#E3E3E0`, Ink `#191919`, Muted ink `#3D3D3A`, Rule `#C8C8C4`, Control edge `#525250`, Functional teal `#007D74`, Decorative teal `#00F2DE`, Error `#9E2424`. Fuchsia, gold and legacy cyan are retired.
- **Typography:** Instrument Sans (regular and semibold) as a single family with a system fallback.
- **Identity:** the stacked wordmark (`public/logo.svg`) carries the brand; the compact dot (`public/favicon.svg`) is used for the favicon and small marks. Keep the two distinct — do not redraw the wordmark in a generic font.
- **Social preview:** `public/og.png` (1200×630).
- **Focus and motion:** 2 px teal focus outline with 3 px offset; decorative motion is bounded and respects `prefers-reduced-motion`.

## How to use

1. Land, set a ninja name, and talk to NG — or skip straight to a flow.
2. Build a Problem Statement: talk through a raw idea and sharpen it into a clear problem and solution.
3. Design Process Critique: upload research/process documents and get a critique tied to the evidence.
4. Final Roast: upload final assets plus framing docs for a direct critique of the final output.

Use the in-app **How to Use** button to see the same guidance.

## Runtime setup

Use Node `24.14.1` for local work. The repo includes `.nvmrc`, and the app also builds on Vercel within the supported `>=20.19.0 <25` range.

```bash
nvm use
npm ci
cp .env.example .env
npm run dev
```

The app runs on `http://localhost:3000`.

## Environment variables

Copy `.env.example` and set the values you need:

- `OPENAI_API_KEY`
  Use this on the server or hosting platform for the secure proxy.
- `OPENAI_MODEL`
  Server-side model. The proxy pins the model to this value and ignores any model the client sends. Defaults to `gpt-4.1-mini`.
- `ALLOWED_ORIGINS`
  Optional, comma-separated list of allowed request origins. When set, only these origins may call the proxy. When unset, non-browser callers are still rate-limited and cross-origin browsers are blocked by CORS.
- `OPENAI_HEALTH_MODEL`
  Optional; the model used by the `api/health.js` upstream check. Defaults to `gpt-4.1-mini`.
- `VITE_OPENAI_PROXY_URL`
  Defaults to `/api/openai`.
- `VITE_OPENAI_MODEL`
  Browser-side hint only; the server-side `OPENAI_MODEL` is authoritative.

## Local build

```bash
npm run build
```

The production files are generated in `dist/`.

## GitHub repo hygiene

This repo includes:

- `.github/workflows/ci.yml` to install and build on pushes and pull requests
- `.nvmrc` so collaborators land on a working Node version faster

## Deployment options

### Production (Vercel)

The app is deployed to Vercel at <https://not-a-guru.vercel.app>.

Vercel hosts both the static frontend and the `api/openai.js` serverless function, so the OpenAI key stays server-side and the frontend simply calls `/api/openai`.

Set these in the Vercel project environment:

1. `OPENAI_API_KEY` (required)
2. `OPENAI_MODEL` (optional; defaults to `gpt-4.1-mini`)
3. `ALLOWED_ORIGINS` (optional)

`vercel.json` is included for SPA routing.

There are two ways to deploy:

1. **Git integration (auto-deploy).** Import the GitHub repo into Vercel; pushes to `main` trigger a production deployment automatically.
2. **CLI.** Run `npx vercel --prod` from the repo (or `vercel link` first, then `vercel --prod`).

**Gotcha — "Verified commits required".** If Vercel → Project Settings → Git → Deployment Protection → *Verified commits required* is enabled, Git-triggered production deployments are blocked for any unsigned commit (the deployment reports "Blocked — the commit signature couldn't be verified"). Either GPG-sign your commits or disable that setting. The CLI deploy path is not subject to the commit-signature check.

### GitHub Pages preview (UI-only)

The `.github/workflows/deploy.yml` "Manual GitHub Pages Preview" workflow ships only the static frontend (`dist/`). GitHub Pages cannot run the `api/openai.js` serverless function, so that preview has no working chat. Use Vercel for a working deployment.

## Embed in Wix

Use the embed-optimized URL to keep the UI clean inside an iframe:

`https://not-a-guru.vercel.app/?embed=1`

In Wix:

1. Add -> Embed -> HTML iframe.
2. Set the iframe URL to the embed link above.
3. Set width to 100% and height to 800-1000px.

### Optional: auto-resize the Wix HTML component

If you are embedding via a Wix HTML element with Velo enabled, you can auto-resize the embed so it does not create an oversized scroll area.

1. Use the embed URL in the HTML component.
2. Add this page code (Velo) and set `#html1` to your HTML element ID:

```js
import { onMessage } from 'wix-window-frontend';

$w.onReady(() => {
  onMessage((event) => {
    const data = event.data;
    if (data?.type === 'not-a-guru:resize' && typeof data.height === 'number') {
      const nextHeight = Math.max(520, Math.min(1100, Math.floor(data.height)));
      $w('#html1').height = nextHeight;
    }
  });
});
```

The app posts `{ type: 'not-a-guru:resize', height }` messages to its parent when `?embed=1` is set.

## Remaining recommended cleanup

1. Add tests for the server proxy (`api/openai.js`), the onboarding/triage flow, and tool actions.
2. Add React component and hook tests (the `useThreadRunner` effects are currently untested).
3. Consider GPG-signing commits (or disabling "Verified commits required" on Vercel) so Git-triggered production deploys are not blocked.
