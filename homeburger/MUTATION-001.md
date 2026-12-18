# HOMEburger Mutation 001 — Borrow a Little Good

Status: prototyped; browser checks passed on the local HTML specimen. Human usefulness and physical printing remain untested.

## Parents and seam
- Original membership card: chat-approved fictional specimen, no obligation or identity verification.
- webZ HOMEburger mission porch: homeburger/index.html at original commit 3c55605f37b08e278d5488b736d44ceb1dc26206. Local voluntary mission selection.
- lemonPRESS physical edition practice: https://github.com/the-static-collective/lemonPRESS/blob/main/README.md ; conceptual production parent, not an executed publishing adapter.
- Graft: a printable offline mission card with an optional handwritten return. No backend, account, money, remote submission, official credentials or claimed shelter relationship.

## Hypothesis and control
A normal membership card carries belonging. The descendant carries belonging plus an offline action-and-return affordance. Test whether readers understand and use this independently without feeling obligated. Proposed small field trial: five consenting adult readers, compare original-only against original-plus-descendant; ask what the card permits, whether action is optional, and whether they would keep it. No names required. Stop if anybody interprets membership as contingent on completing a mission. No human trial performed.

## Receipt
- Card source: homeburger/library-cards.html, commit 365862f4c679166f60bf9f97e6d66111071043b5.
- Navigation link: commit ae464fd289d54136e74763a7e1148286d0ca9727.
- Local Chromium via Playwright set_content: two cards; mobile width; print click (stubbed window.print); print-only mode; no content overflow at 390px and 816px viewports; no JS errors. Initial 2.5-inch card clipped content; corrected to 2.8 inches. File navigation blocked by environment, so tests loaded HTML content directly. No physical printer or real print dialog exercised.
- Cost: no new service or recurring runtime. Paper/ink are user costs. Rollback: revert navigation and/or card commit; parents remain independently useful.
- Source and descendant remain identifiable; no publication, deployment, merger, real animal interaction or fundraising occurred.
