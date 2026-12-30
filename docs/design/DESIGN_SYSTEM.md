# Design system proposal

Aim for an editorial service-business tool with a warm neutral canvas, deep blue primary controls and sturdy typography. Use Instrument Sans for interface copy and IBM Plex Mono selectively for number alignment and worked examples. Evaluate fallback fonts and layout shift before shipping. Temporary brand and tokens live under `src/config` and CSS custom properties.

| Token | Initial value |
| --- | --- |
| Surface / text / muted | #F7F5F0 / #142238 / #475569 |
| Accent / accent text | #174A8B / #FFFFFF |
| Border / focus | #CBD5E1 / #1D4ED8 |
| Success / warning / error text | #14653C / #854D0E / #9F1239 |
| Type scale | 14, 16, 18, 24, 32, 44 px with responsive display |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64 px |
| Shape | 8 px controls, 12 px panels; borders for separation |
| Grid | 4 columns base, 8 at 768 px and 12 at 1024 px; content max 1200 px |
| Icons and motion | Lucide at 16 or 20 px; brief 120–180 ms transitions with reduced-motion support |

Keep form labels visible, group related costs in fieldsets, and render currency and units next to inputs. Announce significant result or validation changes with polite live regions and avoid announcing every keystroke. Use 44 px interaction targets where practical. Test WCAG 2.2 AA contrast, keyboard access, focus visibility, zoom, accessible names and errors. See [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

Tables align money values and expose a compact mobile view. Charts include text summaries and use labels or patterns alongside colour. Use contextual empty states with one action, stable loading placeholders, field-level error recovery and concise, accessible success feedback. Use real product examples and avoid decorative filler or fabricated proof.
