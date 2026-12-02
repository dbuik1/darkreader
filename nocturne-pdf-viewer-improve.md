Started 2026-11-17. David confirmed the PDF viewer (PR #4) works in full Chrome and asked to improve the viewer itself.

- Decision (mine, technical): extend Nocturne's viewer (src/ui/nocturne/pdf-viewer) with pdf.js components, not vendor pdf.js's full viewer. pdfjs-dist ships no full viewer (only web/pdf_viewer.mjs components); the generic viewer's UI is small, low-contrast and Firefox-styled, clashes with Nocturne's 7:1 contrast and 44px targets, and its pipeline would need patching for the photo colour restore. PDFViewer already supports rotation, spread and scroll modes.
- Planned features: thumbnails, contents (outline), rotate, two-page view, present, download, properties, "Original colours" toggle, open in browser viewer, keyboard zoom.
- Layout canvas (round 1, drawn in Nocturne's look; boards A–F): https://claude.ai/artifact/HFZUjZenypFCacERRPN7w4, committed in design/pdf-viewer/layout/ on branch claude/project-thread-2v588k. I recommended A (top bar + left panel).

**Why:** a later thread continuing this needs the canvas URL and the reuse decision.
**How to apply:** re-use the same canvas URL; never create a new one. Related: [[nocturne-gap-fixes]], [[nocturne-ui-redesign]]

Update 2026-11-17: built layout A ahead of David's pick (decision card still open). PR #8 (branch claude/project-thread-2v588k): side panel (thumbnails + contents), More menu, find box, present, download, properties, original colours, keyboard zoom, reopen at last page (localStorage keyed by PDF fingerprint). Test file tests/gaps/pdf/report.pdf (make-report.py). Gotcha: LESS turns rgb(r g b / a) into opaque hex, so use rgba() in .less files. Zip Nocturne-1.0.3.zip = main + PR #6 + PR #7 + PR #8, LICENSE added. If David picks B–F, restyle toolbar.ts/panel.ts/style.less; the feature modules (thumbnails, outline, actions) are layout-free.

2026-11-17 01:42: David picked layout A, so PR #8 as built is the chosen design. No styling round: it uses Nocturne's existing look.
