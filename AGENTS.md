<!-- template-files:start -->

## Checks

Run the checks that cover your change after every edit, and all of them before you finish:

- `pnpm check`
- `pnpm lint --format agent`

<!-- template-files:end -->

## Tests

After changing `packages/starlight-view-modes`, run the unit tests with both Markdown processors:

- `pnpm --filter starlight-view-modes test:satteri run`
- `pnpm --filter starlight-view-modes test:unified run`

Always run the full suites. The fixture builds in `tests/builds.test.ts` load the plugin through Astro, so `--changed` and `--sinceLastRun` miss them.
