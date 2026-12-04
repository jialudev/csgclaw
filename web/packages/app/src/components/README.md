# Component Modules

This directory holds the app's shared component entrypoint and cross-page compositions.

- `ui/index.ts` only re-exports `csgclaw-ui`. Implement reusable UI in the package.
- Import shared feature views from `csgclaw-ui/business/<Feature>`. Their implementations and product icons live in `web/packages/csgclaw-ui/src/business/`.
- Page-private components belong under `src/pages/<PageName>/components/`.

See [docs/tech/web/development.md](../../../../../docs/tech/web/development.md) for the full frontend rules.
