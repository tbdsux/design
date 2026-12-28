<a href="https://design.tbdh.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img alt="tbdh design: components for dashboards and AI interfaces" src=".github/assets/banner-light.png">
  </picture>
</a>

A shadcn registry of our components, built on [Base UI](https://base-ui.com).

## Layout

A pnpm workspace:

- `apps/www` is the docs site, built with [Docpine](https://docpine.tbdh.dev). It also serves the registry at `/r/{name}.json`.
- `packages/ui` holds the registry: the component source that gets published, plus the icon placeholder and the vendored Bklit and EvilCharts code it uses.
- `packages/editor` holds the Tiptap editor, so its dependencies stay out of `packages/ui`.

In `packages/ui`:

- `registry/default/ui/*` holds the component source.
- `registry/default/examples/<name>-demo.tsx` is the demo at the top of each component's docs page. Other `<name>-<slug>.tsx` files there are examples used by its MDX docs.
- `registry.json` lists the published items. The landing page, the nav on `/blocks` and every Installation section are made from it.

In `apps/www`:

- `content/docs/components/(<category>)/<name>.mdx` is a component's page: its title and description, demo, installation, usage, examples, API reference and accessibility notes. The folder in parentheses is the sidebar group and isn't part of the URL.
- `content/docs/<name>.mdx` holds the overview pages (Introduction, Get started, ...) at `/docs/<name>`. `content/docs/_meta.ts` puts them in order.
- `docpine.config.ts` sets up the site, and `components/` holds the parts of it that aren't Docpine's own, such as the landing page and the footer.

Registry files keep their `@/registry/...` and `@/components/...` imports, because the shadcn CLI rewrites those for consumers. `apps/www/tsconfig.json` maps them to `packages/ui`, and `apps/www/theme.css` tells Tailwind to scan `packages/`.

## Develop

```bash
pnpm install
```

```bash
pnpm dev
```

## Build the registry

```bash
pnpm registry:build
```

This builds every `packages/*/registry.json` into `apps/www/public/r/{name}.json` and merges their indexes into `apps/www/public/r/registry.json`. `pnpm build` runs it before `docpine build`.

## Add a component

1. Add the source at `packages/ui/registry/default/ui/<name>.tsx`. Import other registry components as `@/registry/default/ui/<other>`; the shadcn CLI rewrites those paths for consumers.
2. Add an item to `packages/ui/registry.json` with a `title` and `description`. Put its npm packages in `dependencies`, and add them to `packages/ui/package.json` too. Put the other items of ours it uses in `registryDependencies` as `@tbdh-design/<other>`, so consumers get our version and not shadcn's.
3. Add `packages/ui/registry/default/examples/<name>-demo.tsx` with a default export. The build fails without it.
4. Write its page at `apps/www/content/docs/components/(<category>)/<name>.mdx`, following `button.mdx`. It starts with `<Preview name="<name>-demo" />` and `<RegistryInstall name="<name>" />`, then has `## Usage`, `## Examples`, `## API Reference` and `## Accessibility`. Each example is a file `registry/default/examples/<name>-<slug>.tsx`, shown with `<Preview name="<name>-<slug>" />`.
5. Run `pnpm registry:build`, and `pnpm --filter @tbdh-design/www check` to find broken links and missing previews.

To start from an upstream shadcn component, run `npx shadcn@latest add <name>` in `packages/ui`, move the file from `components/ui/` into `registry/default/ui/`, and change any `@/components/ui/...` imports to `@/registry/default/ui/...`.

## Add a component package

Bigger components, like an editor, get their own package so their dependencies stay out of `packages/ui`:

- Create `packages/<name>` with a `package.json` and a `registry.json`, and put its source under `registry/<name>/` (`ui`, `lib`, `examples`, `blocks`). Import its own files as `@/registry/<name>/...` and ours as `@/registry/default/...`. The CLI rewrites any `@/registry/<style>/ui/...` the same way.
- Item names must be unique across packages. `pnpm registry:build` picks the package up and fails on a clash.
- For the docs site, map `@/registry/<name>/*` in `apps/www/tsconfig.json`, add the package to `apps/www/package.json` and its `registry.json` to `apps/www/lib/registry.ts`, and add its `registry.json` and examples folder to `registry` and `previews` in `apps/www/docpine.config.ts`. `packages/editor` is wired up this way.

## Change the theme

Theme tokens and the density rules live in two places: `apps/www/theme.css`, which styles this site, and the `theme` item in `packages/ui/registry.json` (`cssVars` and `css`), which is what consumers install. Change both, and keep the values the same. A component that uses a token shadcn doesn't have also lists it under its own `cssVars`, like `status-dot` does.

## Use it in another project

In the consumer's `components.json`:

```json
{
  "registries": {
    "@tbdh-design": "https://design.tbdh.dev/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest add @tbdh-design/button
```

## License

[MIT](LICENSE)
