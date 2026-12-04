# csgclaw-ui

React UI primitives adapted from CSGClaw. Includes Button, Breadcrumb, Checkbox, Dialog, DropdownMenu, Field, TextInput, TextArea, Select, Combobox, Popover, SegmentedControl, Slider, Switch, Tooltip, GlobalNotice, EmptyState, DismissibleAlert, and PanelHeader.

## Install

```sh
pnpm add csgclaw-ui
```

The package uses React 19.2 and exports ESM, TypeScript declarations, and compiled CSS.

```tsx
import { Button, Checkbox, Field, TextInput } from "csgclaw-ui";
import "csgclaw-ui/styles.css";

export function Example() {
  return (
    <form>
      <Field label="Workspace name" required>
        <TextInput name="name" required />
      </Field>
      <Checkbox aria-label="Select all" checked="indeterminate" />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </form>
  );
}
```

Load the CSS once in your app entry. Components ship with compiled CSS Modules and do not require Tailwind or an application-wide reset.

## Theme and overlays

The default theme is light. Set `data-csgclaw-ui-theme="dark"` on the document root for a dark theme that includes portalled overlays. Override `--csgclaw-ui-*` variables to customize the theme. For a nested theme, pass a host inside that theme to the overlay's `portalContainer` option.

Use a `TooltipProvider` around any subtree that uses tooltips, including the shared `DialogCloseButton`.

## Business components

Import the feature you need, and load the compiled business CSS once alongside the primitive CSS. The business CSS includes the package's workspace tokens and utilities.

```tsx
import { FileTypeIcon } from "csgclaw-ui/business/FileTypeIcon";
import "csgclaw-ui/styles.css";
import "csgclaw-ui/business.css";

export function FileIcon() {
  return <FileTypeIcon name="report.pdf" />;
}
```

The feature folders under `src/business` expose their public components through `csgclaw-ui/business/<Feature>`. The `csgclaw-ui/business` entry also exports `createTranslator("en" | "zh")` and the workspace provider. Set `data-theme` and `data-csgclaw-ui-theme` on the document root to the same `light` or `dark` value when using both layers.

Components driven by props can render by themselves. For connected views, mount the providers used by that feature:

- Use `TooltipProvider` from `csgclaw-ui` for tooltips.
- Install `@tanstack/react-query` and provide `QueryClientProvider` for views that fetch data. Use the same client as the host so query caches and invalidation are shared.
- Install `react-router-dom` and provide a router for conversation workspace and connector views that use navigation.
- Pass workspace state and host actions to `BusinessWorkspaceProvider` when using model provider settings or workspace actions. The provider takes the `BusinessWorkspace` interface. Views that call the backend use the CSGClaw HTTP API under the host's deployment base. Serve or proxy those endpoints from the host project.

### Assets

Add `csgclawBusinessAssets()` from `csgclaw-ui/vite` to a Vite project's plugins to serve and emit the shared event worker, avatars, icons, provider logos, and PDF preview assets. Other toolchains can copy the published package's `assets/sse-shared-worker.js` and `assets/{avatar,icons,model-providers}` folders to the site base. For PDF preview, copy `cmaps`, `standard_fonts`, `wasm`, and `build/pdf.worker.min.mjs` from the package's `pdfjs-dist` dependency to `pdfjs/` under that base, keeping the licenses with their assets. Configure the host document base so relative URLs resolve to that deployment base.

## Develop in CSGClaw

Run `corepack pnpm install --frozen-lockfile` from `web/`.
The app uses `csgclaw-ui: workspace:*` and reads this package's source during Vite development and builds. Run `make web-dev` from the repository root or `corepack pnpm dev` from `web/packages/app/` to edit and preview the app and primitives together.

Run `corepack pnpm --filter csgclaw-ui build` from `web/` to create the npm artifacts. Use `npm pack` from this package to test the release in another app before publishing.

## Releases

Bump `version` in this package's `package.json` and merge the change to upstream `main`. The release workflow skips unchanged and already published versions. Stable releases go to `latest` and prereleases go to `next`.

For one-time setup, restrict the GitHub Actions environment `csgclaw-ui-release` to deployments from `main`. In the npm package's Trusted Publisher settings, select GitHub Actions and authorize `OpenCSGs/csgclaw`, workflow `publish-csgclaw-ui.yml`, and environment `csgclaw-ui-release`. Enable direct publishing for that publisher. The workflow uses OIDC for npm authentication.

## Source and license

See [NOTICE](./NOTICE) for the upstream source and [LICENSE](./LICENSE) for its terms.
