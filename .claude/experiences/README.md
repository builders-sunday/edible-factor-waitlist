# Experiences (decision log)

A durable record of significant decisions and experiments in this repo:
what we tried, what we decided, and above all **why**. Git history and
memory already record what changed; this folder records the reasoning,
so future work (human or agent, on any harness) can weigh a new change
against past requirements and learnings instead of rediscovering them.

## When to add an entry

Add one whenever a decision is non-trivial and worth remembering later,
especially when:

- we rejected an approach (record why, so it is not reintroduced),
- we removed or undid a feature (record the cost and pain points that
  drove the removal, not just the removal itself),
- we made a real tradeoff,
- an agent ran a significant experiment or analysis (an SEO run, a perf
  audit, an eval) whose findings should outlive the session,
- we changed direction or a convention.

Skip the trivial: routine copy tweaks, small style fixes, obvious bug
fixes.

## Capturing the why

An entry without a why is just a changelog line. When the reason for a
change is not stated, whoever is making it (human or agent) should ask
before recording: what triggered this, what did it cost, what were the
pain points, what would make us revisit it? The answers go in the entry,
in the requester's own words where possible.

## Before any big decision

Read the index below before an architecture change, a dependency add or
removal, a feature removal, a big refactor, or re-running a previously
rejected experiment. If a past entry covers the ground, weigh it before
relitigating; if the situation has genuinely changed, say so in a new
entry that links back to the old one.

## Format

One markdown file per experience, named `YYYY-MM-DD-short-slug.md`. Use
these sections:

- **Status** - what we decided in one line, plus the PR if shipped.
- **Context** - the situation and what prompted it.
- **The why, as given** - the stated reason for doing or undoing this,
  in the requester's own words where possible (trigger, cost, pain
  points). Ask if it was not stated.
- **Idea / options** - what was considered.
- **What we found** - the evidence, with sources.
- **Decision** - what we are doing (and not doing).
- **What we shipped** - concrete changes, if any.
- **Revisit if** - the conditions that would make us reopen this.

## Index

- [2026-12-20 - Design kit](2026-12-20-design-kit.md) - serve the original artwork in previews and downloads, pack the full set on request (#172).

- [2026-11-05 - build-blog.mjs retired, blog/ is hand-edited](2026-11-05-retire-build-blog.md) - why the generator now exits instead of being brought up to date, with what a run did to main and to the reel clips branch.
- [2026-11-05 - /why-not-petpooja removed](2026-11-05-remove-why-not-petpooja.md) - why a confidential client sales note was deleted rather than gated, why noindex never made it private, and the stale copy that outlived the delete.
- [2026-11-03 - Blog hub split into six sections, eight posts added](2026-11-03-blog-sections.md) - why static sections with an anchor jump row beat a flat list or filter chips, the post to section mapping, what was and was not re-checked, and the pre-existing `/blog` to `/blog/` 308.

- [2026-10-29 - Plate hero motion](2026-10-29-plate-hero-motion.md) - a small product-capture loop, quieter plate mark and Ninan's directional navigation underline, with preference-aware playback.

- [2026-10-28 - Plate: current-app design and clearer operator intent](2026-10-28-plate-connected-redesign.md) - replaces the inert listing-claim flow and simulated API narrative with product captures, an explicit local demo and an email introduction.

- [2026-07-10 - Experiences decision log added](2026-07-10-experiences-rollout.md) - the convention itself: why this folder exists and the standing rules around it.
- [2026-07-29 - Hero: phone rotator removed, tagline on one line, colour rotors synced](2026-07-29-hero-one-line-tagline.md) - why the decorative screenshot carousel lost its place in the hero's motion budget, how the one-line headline is sized (container query units, measured not guessed), and the pre-existing stray `</div>` that leaves the hero's second column empty.
- [2026-07-29 - Hero arcs v2: the budgets braid around the plate line](2026-07-29-hero-braid.md) - variant B chosen from a two-cut preview; wine spine keeps its choreography, baked braid polylines, whole-svg lightning field gated to desktop + motion-allowed, ghost arc deleted.
- [2026-07-29 - Secondary pages onto the landing brand, and the half-fix line](2026-07-29-secondary-page-brand-pass.md) - the three tiers of brand staleness a sweep must expect (never swept / half swept / token-lagged), why the public /design/ brand kit was deliberately NOT half-fixed, and the committed debug toggle that had put REVIEW badges on the public legal page.
- [2026-07-29 - HTML entry-point caching: the max-age=300 "fix" was the bug](2026-07-29-html-cache-freshness.md) - the pages `_headers` covered were the only stale ones (the platform default is already max-age=0), why `?v=N` cannot version an entry URL, five options deliberated, and the rollout-propagation caveat no header can fix.
- [2026-07-29 - Touch targets, contrast, and the two hardcoded-utility traps](2026-07-29-a11y-and-one-ground.md) - why `<body>` kept painting the OLD background after the token moved (a baked `.bg-bg` class outranks `html, body`), the same trap on `.text-inklow`/`.text-inkdim`, and why contrast has to be measured from painted pixels rather than by walking the DOM for a background colour.
- [2026-07-29 - CTA card and lede: one glass field, one reassurance line, three statements](2026-07-29-cta-card-and-lede-tightening.md) - why "one line at the very end" needed the copy shortened (measured: the string wanted 440px, the narrowest card has 265px), why the placeholder needs its own font-size once it carries the CTA, and the contrast-harness bug where `color(srgb ...)` parsed as 0-255 invented 80 light-theme failures.
- [2026-07-29 - Hero background: the two budget lines, converging and alive, in both themes](2026-07-29-hero-converging-arcs.md) - porting the artifact's arcs, why they were changed from crossing to converging and from draw-once to a 9s loop, why the convergence point sits at the exact centre of the viewBox (slice cropping, measured per breakpoint), and the CSS-transform-beats-presentation-attribute trap that silently drew the marker off screen.
- [2026-07-29 - Desktop and ultrawide: CTA card back in the hero, and a band that grows](2026-07-29-desktop-ultrawide-band.md) - closing the stray `</div>` the entry above deferred, resetting the body margin nobody had reset, and the one `--band-grow` number that unfreezes the layout above 1441px. Also why anything describing the CTA card must key off the CARD (container queries) and not the viewport, and the baseline-vs-changed audit method that proved zero new defects.
- [2026-10-09 - Repo-internal files 404, and unknown URLs stop returning the homepage](2026-10-09-internal-paths-404.md) - why a root `404.html` plus a middleware scoped by a hand-written `_routes.json` (not a bare middleware, not `_redirects`), why the middleware keeps its own explicit pattern instead of blocking everything outside `/api`, and the encoded-path residual that only moving the publish directory would close.

- [2026-12-16 - Verify storage before showing success](2026-12-16-waitlist-delivery.md) - signup, duplicate handling and retry.
