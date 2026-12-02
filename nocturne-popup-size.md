2026-11-17: David found the popup "tiny" in real Chrome. Cause: `width: min(22.5rem, 100vw)` on body; Chrome sizes popups from a tiny starting window, so 100vw collapsed it to ~183px. Fix in PR #7 (branch claude/project-thread-ac5ut4): fixed 22.5rem, `width: auto` only under `pointer: coarse`. Never use vw or % widths on the popup body.

Testing the real popup (not the page loaded in a tab): headed Chromium under xvfb-run, launchPersistentContext with --load-extension and --remote-debugging-port, call `chrome.action.openPopup()` from the service worker, then connectOverCDP and find the page whose URL contains popup. Earlier headless screenshots hid this bug.

Nocturne-1.0.2.zip in project files = main + PR #7 + PDF-viewer-default branch (claude/project-thread-ubjoed), version bumped to 1.0.2 in the zip only, LICENSE added by hand.

Related: [[nocturne-ui-redesign]], [[nocturne-store-readiness]]
