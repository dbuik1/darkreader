Goal (David): a universal dark mode for Chrome that darkens every page properly, including PDFs, canvases, closed shadow DOM and images. David decided to fork Dark Reader rather than build a separate extension; the fork is Nocturne, at dbuik1/darkreader (PRs go to its main, never upstream).

David's standing notes:
- Credit Dark Reader properly everywhere and keep its MIT LICENSE exactly as upstream ("MIT License, Copyright (c) 2026 Dark Reader Ltd."). Never use the Dark Reader name or mascot for the fork.
- Dark mode is the default, for pages and for Nocturne's own popup and settings.
- The interface must be as accessible as possible: text at 7:1 contrast or better, 16px base, 44px targets, native elements, full keyboard use.
- Never deliver markdown or text files to him; short answers in the reply, longer write-ups as Claude Docs. British English. Ask him only about taste, direction, money or anything public.

Decided and done (merged to main): README credit and gap test pages (#1), rename to Nocturne with in-app credit (#2), accessible popup and settings rebuild in src/ui/nocturne (#3), gap fixes for canvas, closed shadow DOM, images and a pdf.js viewer (#4), dark interface by default plus store listing drafts and privacy policy (#5). David confirmed the PDF viewer works in full Chrome (17 Nov 2026) and picked layout A (top bar and side panel) for the viewer improvements.

On hold: Chrome Web Store submission, because David has no listing slots left. He installs Nocturne unpacked from a release zip; the build does not copy LICENSE, so add it to the zip by hand. Still his to do: a screen reader pass and the final name decision (another 35-user "Nocturne" exists in the store).

Open pull requests as of 30 Nov, all built (check whether they have merged since; David never merges, so land them once green):
- dbuik1/darkreader #6, branch claude/project-thread-ubjoed: open PDFs in Nocturne's viewer by default (version 1.0.1). Expect a version conflict with #7.
- dbuik1/darkreader #7, branch claude/project-thread-ac5ut4: stop Chrome shrinking the popup to half width (never use vw or % widths on the popup body).
- dbuik1/darkreader #8, branch claude/project-thread-2v588k: PDF viewer side panel (thumbnails, contents), find, rotate, present, download, properties, original colours, keyboard zoom.

Latest build: Nocturne-1.0.3.zip = main + #6 + #7 + #8. Until those merge, any new zip must include all three branches and use a version above 1.0.3. GitHub Actions are off on the fork, so run the unit tests locally.

Re-sent Dec 2 2026: the first move on 30 Nov didn't land in this repo's memory; every note came across this time.

This project works in dbuik1/darkreader. It moved here from the Claude project "Dark mode extension".
