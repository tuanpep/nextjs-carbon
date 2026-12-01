# nextjs-carbon

Foundation: **Next.js 16**, **Mantine**, **TanStack Query**, **next-intl** (Vietnamese default, English). **App / modules** layout and placement: `.cursor/skills/app-modules/SKILL.md` (Cursor skill `@app-modules`).

```bash
bun install
bun run dev
```

Open the [release desk](http://localhost:4204). It is one Harbor 2.4 rollout: the queue, review, and rollout settings use the shared components together.

## Carbon theme

The app uses Mantine components with IBM Carbon tokens. No Carbon runtime is installed.

Light mode follows the Carbon g10 theme (gray page, white layers). Dark mode follows g100. The primary color is Blue 60 (`#0f62fe`). Default corners are square. IBM Plex Sans and IBM Plex Mono are loaded in the root layout.

- `modules/ui/theme/carbon-theme.ts` owns palettes, type, spacing, and light/dark semantic tokens.
- `modules/ui/theme/carbon-components.ts` and `carbon-extra-components.ts` register shared overrides. Keep feature-specific styles with the feature.
- Use `Select` or `MultiSelect` for a styled popup. `NativeSelect` uses the browser's menu, which the theme cannot style.
- Use Mantine props as usual: `filled` for primary, `default` for secondary, `outline` for tertiary, `subtle` for ghost, and `dashed` for a dashed border. For buttons and text inputs, Mantine `xs` / `sm` / `md` / `lg` / `xl` map to Carbon's 32 / 32 / 40 / 48 / 64px sizes.
- Components without a dedicated override inherit shared tokens and retain Mantine's structure and behavior. Optional Mantine packages are not themed individually.

References: [Carbon color tokens](https://github.com/carbon-design-system/carbon/blob/main/packages/colors/tokens/colors.tokens.json), [Carbon g10 theme](https://github.com/carbon-design-system/carbon/blob/main/packages/themes/tokens/themes/g10/theme.tokens.json), and [Mantine Styles API](https://mantine.dev/styles/styles-api/).

### Components built on Mantine

Import reusable UI from `modules/ui/components/<group>/`: `display`, `feedback`, `inputs`, `navigation`, or `overlays`. Keep component tests and styles next to their component. The release desk in `modules/release/` is the working example.

| Components                                                                        | What they provide                                                                                                   |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Mentions`, `Transfer`                                                            | Controlled `@` suggestions and a searchable two-list selector                                                       |
| `Popconfirm`, `Trigger`, `ResizeBox`                                              | Confirmation and click popovers, plus horizontal pointer and keyboard resizing                                      |
| `BackTop`, `Comment`, `PageHeader`, `Result`, `Statistic`, `Message`, `Watermark` | Scroll-to-top, content and status layouts, inline feedback, and a decorative watermark                              |
| `Upload`                                                                          | File selection, progress, cancellation, and retry through a caller-supplied transport; the desk does not send files |
| `DataTable`                                                                       | Client-side sorting, filtering, selection, and pagination; no virtualization or expandable rows                     |

These use the app theme and have their own props.

## i18n

- Config: `lib/i18n/` (`config.ts`, `request.ts`, `actions.ts`)
- Messages: `messages/vi.json`, `messages/en.json` (keep keys aligned)
- Cookie: `DX_LOCALE` (HTTP-only, one year)
- Vietnamese default; URLs have no locale prefix

## Data fetching

- `app/providers.tsx` wraps the app in `QueryClientProvider`
- `lib/query/get-query-client.ts` — server-safe client factory (one browser singleton)

## Extend

| Add    | Where                                            |
| ------ | ------------------------------------------------ |
| Routes | `app/` — thin pages, screens in `modules/`       |
| UI     | `modules/<feature>/components/` or `modules/ui/` |
| Copy   | `messages/*.json` namespaces                     |

| Script             | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `bun run check`    | Format, lint, stylelint, types, unit tests |
| `bun run test:e2e` | Playwright (release desk and i18n)         |

Chromium’s system libraries for Playwright live in `~/.local/playwright-libs`. `test:e2e` adds that folder to `LD_LIBRARY_PATH`. Rebuild it with `apt-get download libnspr4 libnss3 libasound2t64` and `dpkg-deb -x` into that directory when those libraries are not installed system-wide.
