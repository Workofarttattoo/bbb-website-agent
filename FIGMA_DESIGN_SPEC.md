# ChatterTech AI — Figma Design Spec

Use this spec with the **Figma connector** to build the design file from the live site.

## Brand Direction

| Attribute | Value |
|-----------|-------|
| Concept | AI workforce platform — "hire digital employees" |
| Display font | Outfit |
| Body font | Source Serif 4 |
| Primary bg | `#0a0e17` |
| Accent | `#f59e0b` |

All tokens are in `design-tokens.css`.

## Figma Connector Workflow

1. Serve locally: `python3 -m http.server 8080`
2. Run `/figma-create-new-file design ChatterTech AI — Homepage`
3. Run `generate_figma_design` against `http://localhost:8080`
4. Refine with `use_figma` + design system components
5. Update Code Connect URLs in `components/*.figma.js`
