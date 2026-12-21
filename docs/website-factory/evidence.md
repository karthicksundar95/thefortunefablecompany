# Evidence

## Automated checks

- HTML parsed successfully with Python's standard HTML parser.
- `script.js` passed `node --check`.
- `git diff --check` passed.
- All three local JPEG assets decode as valid images.
- JavaScript syntax was rechecked after adding section transitions.
- Unslop scan ran on the final HTML/CSS/JS. Copy and punctuation findings were
  fixed; remaining `tracked-caps-label` findings are accepted as an intentional
  editorial brand system.

## Explicit composition critique

- Found and fixed duplicate full-name identity in the hero.
- Removed orphaned “Issue 01” metadata and isolated sector/CTA copy.
- Rebuilt the hero as one reading path: proposition, single identity, one action.
- Added visible load motion: staggered headline, drawing rule, staged supporting
  copy, plus pointer-based image depth.
- Verified scroll-driven motion in Playwright:
  - Principles track reached 50% progress with a changing computed transform.
  - Foundation frame pinned at the viewport top while its copy reached 81%
    reveal progress.
- Verified the One Parent, Many Worlds constellation:
  - All five controls selected the correct business panel.
  - Canvas rendered 7,720 non-transparent pixels at desktop size.
  - Inactive business panels were removed from the active display and
    accessibility path with native `hidden`.
- Reduced-motion check confirmed foundation text remains visible and static
  (`opacity: 1`, `transform: none`).
- Updated the plugin's design critic and repair contracts to check these failures
  on future websites.

## Browser evidence

- Rendered at `http://127.0.0.1:8000/`.
- First viewport inspected in the integrated browser.
- Hero image, typography, navigation and primary action rendered without
  missing resources.
- Accessibility snapshot confirmed headings, landmarks, image alternatives,
  navigation links and primary content are exposed.

## Known limitations

The group description, five business streams, links and contact email were
migrated from the previous website project. Only the visual direction and stock
photography remain concept-stage. Automated 375/768/1280/1920 viewport checks,
200% reflow, menu interaction testing, and Unslop review remain unperformed
because those tools were unavailable or denied in the session.
