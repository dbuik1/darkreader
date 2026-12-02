Status check on 2026-11-09 (doc: https://claude.ai/artifact/8YvmRBSG1RP7LL47p3RoeF).

- Pages go dark on first install already (src/defaults.ts: enabled true, mode 1). The Nocturne popup/settings followed the OS theme; PR #5 (branch claude/project-thread-wjtd1n) makes the UI appearance default to dark, with "Match system" stored explicitly as 'system' in localStorage key nocturne-appearance.
- David said dark mode should definitely be the default (2026-11-09).
- 2026-11-09 David chose to draft the listing now. PR #5 also holds nocturne/PRIVACY.md, nocturne/HELP.md (Help + Privacy links in the UI point there via NOCTURNE_HELP_URL/NOCTURNE_PRIVACY_URL in src/utils/links.ts), nocturne/store/ (listing.md, 3 screenshots, promo tile), version 1.0.0, new en short description. Screenshots were built from main+PR #4; regenerate via a fake host (--host-resolver-rules) so the popup names a real-looking site; the popup needs chrome.windows.create type popup so the article tab stays active.
- Earlier blockers (before PR #5's second commit): PR #4 unmerged and only headless-tested; no privacy policy; no store description, screenshots (1280x800), promo tile (440x280) or permission justifications.
- Leftovers (version, Help link, description) fixed in PR #5.
- 2026-11-09 re-check: translated extension_description lines (10 locales) and en-GB/en-US still said "Dark Reader"; fixed in PR #5 along with the right-click menu title. Release build of main+#4+#5 loads with no errors. src/_locales/store holds Dark Reader's own listing texts, not built; never paste them.
- David's own hands: real-Chrome check of PR #4, merges, screen reader pass, developer account ($5), name decision (another 35-user "Nocturne" exists), final submit.

**Why:** later threads preparing the store submission should not redo the audit.
**How to apply:** re-check items against main before acting. Related: [[nocturne-gap-fixes]], [[nocturne-ui-redesign]], [[dark-reader-fork-attribution]]

Update 2026-11-13: David has no Chrome Web Store listing slots left, so the store submission is on hold. PRs #4 and #5 merged to main (1a6d093). He installs Nocturne himself as an unpacked extension from /mnt/project-files/dark-mode/nocturne-release/Nocturne-1.0.0.zip (release build of main plus Dark Reader's LICENSE added to the zip by hand; the build itself doesn't copy LICENSE).
