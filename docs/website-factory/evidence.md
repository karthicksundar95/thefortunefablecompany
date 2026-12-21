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
- Grounding review mode is available at `?grounding=1`. It records sources with
  direct evidence in the project; production requests do not load the overlay.
- Kota Jewels is present in the Commerce panel with its deployed storefront link
  (`https://kota-jewels.vercel.app/websites/kota-jewels/v1/`) and a description
  taken from the Kota concept.
- 21st.dev authenticated successfully through its official
  `@21st-dev/cli` package. A catalog query returned five motion/portfolio
  candidates, including Interactive Video Portfolio Scroller, Portfolio
  Projects Showcase, and 3D Stacked Website Cards Scroll. They informed the
  constellation direction as reference evidence only; no source was copied or
  paid retrieval invoked.
- The ready-source redesign added direct evidence for Astryx, Taste and Vercel:
  - CSS-native image lens and transform/opacity transitions.
  - Three-second hero hierarchy and plain-language section copy.
  - Native View Transitions, URL-reflected business state, visible focus and
    transform-only interactive motion.
- Playwright verified the final state convergence:
  - `world=commerce` selected Commerce, counter `05`, and the matching color.
  - Rapid switching settled panel, counter, URL and color to the same business.
  - 375px viewport had `scrollWidth === clientWidth`.
  - Reduced motion hid the lens and left panel transforms static.
- Grounding review now reports **6 direct sources** across 5 components:
  Astryx, Unslop, 21st.dev, Taste, Vercel, and Playwright.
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
migrated from the previous website project; the Kota commerce content comes from
the existing repository storefront. Only the visual direction and stock
photography remain concept-stage. Automated 375/768/1280/1920 viewport checks,
200% reflow, menu interaction testing, and Unslop review remain unperformed
because those tools were unavailable or denied in the session.
