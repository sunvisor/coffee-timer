# coffee timer

A pour-over coffee timer with reusable recipes, step-by-step guidance, and gentle audio cues.
Water targets are cumulative, so you can leave your server on the scale without taring between pours.
No account or backend is required: recipes, brew records, and preferences stay in your browser.

[Open the app](https://coffee.sunvisor.net)

Learn more: [日本語](https://coffee.sunvisor.net/about/) · [English](https://coffee.sunvisor.net/about/en/).

## Features

- Japanese and English UI, switchable in Settings
- Create, edit, delete, and reorder recipes
- Record coffee weight, water amount, temperature, preparation, and pour/wait steps
- Markdown descriptions with line breaks
- Automatic step transitions, countdowns, and audio cues
- Cumulative scale readings, pause/resume, skip, and stop controls
- Warnings when recipe water and step totals differ
- Brew records with actual step durations, pauses, and skips
- Create a new recipe from a brew record
- Save recipes to a file (JSON format) and load them to add to or replace your current recipes
- Installable PWA with offline support after the first successful load

## Brewing

1. Choose a recipe on the home screen. A sample recipe is included.
2. Read the preparation notes and prepare your equipment and coffee.
3. Place your server on the scale, tare it to zero, and select **Start brewing**.
4. Follow the countdown and cumulative water targets. Do not tare between pours.
5. Enjoy your coffee and review the actual steps on the completion screen.

The timer's round controls are stop (upper left), pause/resume (upper right), and skip (lower left).
Skipped pour steps still contribute their specified water amount to later cumulative targets.
**Overall** shows actual elapsed time, including pauses, against an estimated total. Pausing extends the
total; skipping removes the unexecuted part of a step.

Water warnings compare 1 ml of water with approximately 1 g. They do not prevent saving or brewing.
Audio cues use media playback volume. Keep the app open while brewing; background execution and
notifications during sleep are not guaranteed.

Supported HTTPS browsers keep the screen awake while viewing a recipe and while brewing, including
pauses. The lock is released on completion or when leaving for home or the editor, and acquired again
when returning to a recipe. Battery-saving settings may prevent this feature from working.

Browser back/forward navigates between app screens. During brewing, history navigation is blocked;
use the stop control to leave. Navigation outside the site and OS gestures cannot be fully disabled.

## Language

Use the language icon to the left of Settings on home to choose **日本語** or **English**.
The language screen shows Japanese and English captions together. Japanese is the default.
The choice is saved locally, applies immediately, and is shared with other open tabs.
UI text, accessibility labels, dialogs, errors, dates, and durations follow the selected language.
Your recipe text and existing brew records are preserved. Only the unsaved sample recipe changes
language automatically.

## Brew records

Completing a brew automatically saves the recipe snapshot, timestamps, and actual step durations.
Skipped steps record only the time up to the skip; pauses are added to the current step.
Stopped or unfinished brews are not saved.

Open **Settings → View brew records** for a list of titles and start dates, then select a record for details.
**Save as recipe** opens an editable copy using the measured durations, including pauses.
Times are rounded up to whole seconds, with a minimum of one second. Water amounts remain the
original recipe values; actual water quantities are not measured.

Records are stored separately in localStorage, limited to the latest 100 records and approximately 1 MB.
Older records are removed as limits or storage pressure require. Editing or deleting the original recipe
does not change existing records. Recipe backup files do not include brew records or language settings.

## Recipes and backups

Storage is specific to the browser and site origin. Recipes do not sync automatically between devices,
browsers, or local and deployed instances. Save your recipes to a file (JSON format) in Settings
before clearing browser data or changing devices. Load the saved file to bring your recipes back.

Loading a saved file adds its recipes to your list by default. You can also choose to replace the
entire list, with confirmation before any recipes are removed.
See the [app documentation](app/README.md#backup-format) for technical details of the file format.

## Local development

Use Node.js 24 and npm. Run these commands from the repository root:

```sh
npm ci --prefix app
npm run dev --prefix app
```

Open the URL printed by Vite. The development server does not enable a service worker.
To preview the production build and PWA:

```sh
npm run build --prefix app
npm run preview --prefix app
```

## Checks and CI

```sh
npm test --prefix app
npm run lint --prefix app
npm run check:pwa --prefix app
```

`check:pwa` runs TypeScript checks, a production build, and checks of the manifest, icons, registration,
and precached assets. Output is written to `app/dist`.

[GitHub Actions](.github/workflows/ci.yml) runs on pull requests when opened, updated, or reopened,
using Node.js 24. It installs dependencies and runs lint, tests, type checks, the production build, and
PWA checks. Older runs for the same PR are cancelled. Pushes and merges to main do not trigger CI.

## Releases

[Release Please](https://github.com/googleapis/release-please-action) manages version updates and
tags through a separate [release workflow](.github/workflows/release-please.yml).
On pushes to `main`, it creates or updates a release PR for `app`. Review and merge that PR to create
the `vX.Y.Z` tag and GitHub Release. The PR updates `app/package.json`, `app/package-lock.json`,
`app/CHANGELOG.md`, and `.release-please-manifest.json`; the app footer follows the package version.
Do not manually bump these versions or create release tags for normal releases.

Use Conventional Commits for changes included in `app`:

- `fix: ...` produces a patch release, for example 1.0.8 to 1.0.9.
- `feat: ...` produces a minor release, for example 1.0.8 to 1.1.0.
- `feat!: ...` or a `BREAKING CHANGE:` footer produces a major release.
- `docs: ...` and `chore: ...` alone do not create a release PR.

Keep these prefixes in the final commit messages on `main`, including PR titles when squash merging.
The existing `v1.0.8` commit is the bootstrap boundary, so its changes are not released again.
The deployment helper in `deploy` is not versioned by Release Please. Releases do not deploy the site.

The workflow uses `GITHUB_TOKEN` by default and needs Contents, Issues, and Pull requests write
permissions. Enable **Settings → Actions → General → Allow GitHub Actions to create and approve
pull requests** in the repository. Release Please does not automatically approve or merge PRs.

PRs and tags created with `GITHUB_TOKEN` do not trigger other GitHub Actions workflows. To run the
existing PR checks automatically on release PRs, configure the optional `RELEASE_PLEASE_TOKEN`
Actions secret with a fine-grained personal access token for this repository (Contents, Issues,
and Pull requests: read/write). Keep credentials out of commits.
You can rerun the release workflow manually on `main` with **Run workflow**.

## Installation and updates

After the first successful HTTPS load and service worker setup, the app works offline.
External images and links in Markdown require a network connection.

- Android / desktop: use the browser's install option.
- iPhone / iPad: use Safari's share menu and **Add to Home Screen**.

The app checks for updates on startup, foreground resume, reconnection, and every minute while visible.
When an update is ready, a modal on the home screen requires **Update** before continuing.
The app does not reload while you are brewing or editing, even when another tab activates an update.

## Cloudflare deployment

The app deploys to Cloudflare Workers Static Assets. From the repository root:

```sh
npm ci --prefix deploy
npm run login --prefix deploy
./deploy/deploy.sh
```

Use `./deploy/deploy.sh --dry-run` to validate without publishing.
See [deployment instructions](deploy/README.md) for commands inside `deploy`, authentication,
and deployment names.

## Project layout

| Directory | Contents |
| --- | --- |
| `app/` | React / TypeScript / Vite app, tests, translations, and PWA configuration |
| `deploy/` | Cloudflare deployment script, Wrangler configuration, and instructions |

React Compiler is enabled. Vite PWA generates the service worker; Vitest and Testing Library run tests.
See the [app documentation](app/README.md) for storage details and instructions for adding languages.

## License

[MIT License](LICENSE)
