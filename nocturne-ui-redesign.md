On 2026-10-30 David asked for a full redesign of Nocturne's popup and settings UI for accessibility, before the gap fixes (PDF/canvas/shadow DOM). Engine untouched.

Audit (axe-core 4.10 + Tab walk on PR #2 build): settings checkboxes unreachable by keyboard (input display:none), popup toggles/sliders are clickable spans, outline:none everywhere, 13 unnamed buttons, secondary text 2.95:1, 10–12px text, no reduced-motion rules.

Proposal doc: https://claude.ai/artifact/BMes38FrvpNp75Kqf8Npgi — rebuild in src/ui/nocturne/ (Malevic, existing connector), light+dark themes following system, all text >=7:1, 16px base, 44px targets, native elements, Nocturne strings file separate from DR locales. Upstream src/ui/popup and src/ui/options stay untouched. Branch: claude/project-thread-gy81px, based on rename-to-nocturne (PR #2).

**Why:** David finds DR's UI low-contrast and badly designed; wants it as accessible as possible.
David approved the rebuild (2026-10-30). PR #3 (stacked on #2) ships the new popup and settings page from src/ui/nocturne/{popup,options}; build tasks point both entries there. Appearance (system/dark/light) stored in extension localStorage key nocturne-appearance. Merged to main 2026-10-31 (PRs #1, #2, #3, in order, merge commits; main 900c16c). Screen reader pass by David still not done. Chrome's extension stylesheet sets body to 75% font size, so body font-size must be set explicitly.
**How to apply:** Audit script: build with `npm run debug`, load build/debug/chrome-mv3 in Playwright with bypassCSP:true to inject axe. Related: [[dark-mode-extension-direction]], [[dark-reader-fork-attribution]]
