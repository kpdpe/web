# Syncfusion icon font extraction

The global stylesheet imports src/vendor/syncfusion/material.css instead of the upstream base theme. This generated copy preserves all upstream CSS except the embedded TTF data URL, replaced with ./e-icons.ttf. The original font bytes and vendor license are retained. No glyph subsetting or format conversion is performed.

Run `node tools/prepare-syncfusion-font.cjs` after changing Syncfusion dependencies. Build, start, watch and test package scripts regenerate automatically. Generated CSS, font and license must be committed so direct Angular CLI invocations also work. Run `node tools/prepare-syncfusion-font.cjs --check` (or the styles:check package script) in CI to detect stale generated files. The script fails for an unexpected upstream font format rather than silently dropping icons. Do not edit generated files manually or modify node_modules.

Angular emits a fingerprinted media/e-icons-<hash>.ttf asset and rewrites the CSS URL, supporting cache invalidation on font changes and relative application deployment paths. Hosting cache headers remain a deployment concern; no hosting changes were made. The separate font still downloads when icons are used.

Validation:
- Extracted font is byte-identical to the original embedded TTF: 208,932 bytes.
- SHA256: d46d67b155a0e845559fc725610fa345720305b6cd5c66b8bcd84a715c4d76ab.
- Production build passes the unchanged 3.10 MB error budget: initial bundle 2.87 MB (previously 3.15 MB); CSS 2.19 MB (previously 2.47 MB).
- Existing 2.5 MB warning threshold and CommonJS warnings remain.
- Built CSS points to the emitted, byte-identical fingerprinted font and no longer contains the embedded TTF data URL.
- 871 upstream theme glyphs render pixel-identically using embedded versus external fonts at 390px and 1440px widths in isolated Chrome.
- Platform UI, component file and whitespace checks pass.

No deployment was performed. This verifies font extraction, not completion of unrelated migration workflows.
