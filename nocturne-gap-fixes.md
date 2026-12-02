PR #4 (dbuik1/darkreader, opened 2026-10-31, branch claude/project-thread-zt82mg) adds all four gap fixes from [[dark-mode-extension-direction]]. One PR with a commit per gap, because sessions may only push to their one designated branch.

- Code lives in src/inject/nocturne (content script: closed-shadow-roots, canvas, images, pdf-redirect, a dynamic-theme wrapper), src/background/nocturne/pdf-viewer.ts, src/ui/nocturne/pdf-viewer, and src/utils/nocturne/image-kind.ts (shared classifier). The build copies pdf.js 6.4 prebuilt files through tasks/nocturne-pdf-viewer.js.
- Settings: theme fields darkenCanvas, darkenImages and styleClosedShadowRoots (on by default) sit in a new "Page content" settings section. UserSettings.openPDFsInViewer (off by default, Chromium MV3 only) sits under "Darken PDF files".
- pdf.js pageColors turns images grey, so the viewer inverts page canvases and copies photo regions back from pdf.js's recorded image coordinates.
- Dark Reader refuses cross-origin fetches to http, IP or port hosts (shouldIgnoreCors). Testing the cross-origin image path locally needs a `--test` build.
- Headless Chromium at /opt/pw-browsers loads the unpacked build fine, and puppeteer-core is in devDeps. Verification so far was headless only, so a full-Chrome check is still pending.
- Also fixed: a blank settings page when opened on a #section URL. messenger.ts now strips the fragment.

**Why:** a later thread picking up review feedback or upstream merges needs to know where the hooks are.
**How to apply:** keep upstream touch points minimal (inject/index.ts imports the wrapper, background/index.ts starts the redirect). Re-run tests/gaps/capture.js after changes.

Update 2026-11-17: David confirmed the PDF viewer works in full Chrome. PR #6 (branch claude/project-thread-ubjoed) makes openPDFsInViewer default on, with a one-time switch-on for old installs (marker nocturnePDFViewerDefaultOn in chrome.storage.local), version 1.0.1. Zip: dark-mode/nocturne-release/Nocturne-1.0.1.zip (built from the PR branch, LICENSE added).
Update 2026-11-17 later: Nocturne-1.0.2.zip (built by the popup-size thread) holds main + PR #6 + PR #7 (branch claude/project-thread-ac5ut4). Any rebuild must include both branches and use a version above 1.0.2. PR #6 sets version 1.0.1, so expect a version conflict with #7 at merge.
