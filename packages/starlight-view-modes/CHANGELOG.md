# starlight-view-modes

## 0.16.3

### Patch Changes

- [#240](https://github.com/trueberryless/starlight-view-modes/pull/240) [`450d4f6`](https://github.com/trueberryless/starlight-view-modes/commit/450d4f6f271bda13d34355c26bc50d023ea56c98) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes keyboard shortcuts being triggered when additional modifier keys are pressed and `Alt` shortcuts not working on macOS.

- [#240](https://github.com/trueberryless/starlight-view-modes/pull/240) [`450d4f6`](https://github.com/trueberryless/starlight-view-modes/commit/450d4f6f271bda13d34355c26bc50d023ea56c98) Thanks [@trueberryless](https://github.com/trueberryless)! - Removes test files from the published package.

- [#240](https://github.com/trueberryless/starlight-view-modes/pull/240) [`450d4f6`](https://github.com/trueberryless/starlight-view-modes/commit/450d4f6f271bda13d34355c26bc50d023ea56c98) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes presentations not starting when the address contains a malformed hash, e.g. `#%`.

- [#240](https://github.com/trueberryless/starlight-view-modes/pull/240) [`450d4f6`](https://github.com/trueberryless/starlight-view-modes/commit/450d4f6f271bda13d34355c26bc50d023ea56c98) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes search engines indexing Zen Mode and Presentation Mode pages as duplicates by pointing their canonical link to the original page, or adding `noindex` when the Astro `site` option is not set.

## 0.16.2

### Patch Changes

- [#238](https://github.com/trueberryless/starlight-view-modes/pull/238) [`357a3b0`](https://github.com/trueberryless/starlight-view-modes/commit/357a3b0b3d6b0ef570775c0a192d491ac85fbc5b) Thanks [@trueberryless](https://github.com/trueberryless)! - Prepares the search in Zen Mode and Presentation Mode for the new search UI of upcoming Starlight versions.

## 0.16.1

### Patch Changes

- [#229](https://github.com/trueberryless/starlight-view-modes/pull/229) [`8189764`](https://github.com/trueberryless/starlight-view-modes/commit/81897640cc1223e15014a302c90ec9be3d2ac9bb) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes the `Ctrl+K` shortcut blocking the page in Zen Mode with a hidden header and build warnings about missing translations.

## 0.16.0

### Minor Changes

- [#227](https://github.com/trueberryless/starlight-view-modes/pull/227) [`7f15544`](https://github.com/trueberryless/starlight-view-modes/commit/7f1554426f2463c7c45119876e94755346299b79) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.43.0`.
  
  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.43.0) to update your project.

## 0.15.4

### Patch Changes

- [#220](https://github.com/trueberryless/starlight-view-modes/pull/220) [`d641d39`](https://github.com/trueberryless/starlight-view-modes/commit/d641d39f4969815e3e46ae540512c4ba7c9bf0cb) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Updates the repository links after the move from the `trueberryless-org` GitHub organization to the `trueberryless` account.

## 0.15.3

### Patch Changes

- [#212](https://github.com/trueberryless-org/starlight-view-modes/pull/212) [`6f95d81`](https://github.com/trueberryless-org/starlight-view-modes/commit/6f95d81f98f6a6a13c052959676fb32cc2ffc435) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes horizontal overflow in Zen Mode on browsers with classic, non-overlay scrollbars.

## 0.15.2

### Patch Changes

- [#210](https://github.com/trueberryless-org/starlight-view-modes/pull/210) [`d55fc98`](https://github.com/trueberryless-org/starlight-view-modes/commit/d55fc98b0bbbfe8d7ad6254273b5be312fcd0c8a) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Fixes Presentation Mode and view mode switching not working in development due to the `picomatch` dependency being loaded in the browser.

## 0.15.1

### Patch Changes

- [#207](https://github.com/trueberryless-org/starlight-view-modes/pull/207) [`3d78426`](https://github.com/trueberryless-org/starlight-view-modes/commit/3d78426606895df1d66fc685d320cae0a955aa4c) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes trailing pause handling inside kept content, enlarges touch targets for presentation controls on touch devices, and clarifies list item pause behavior in the documentation.

## 0.15.0

### Minor Changes

- [#203](https://github.com/trueberryless-org/starlight-view-modes/pull/203) [`599bb3f`](https://github.com/trueberryless-org/starlight-view-modes/commit/599bb3fed32dce3960e14b78915030da80b69414) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Adds a new [Presentation Mode](https://starlight-view-modes.netlify.app/presentation/) to present documentation pages as slide decks, configurable using the new [`presentationModeSettings`](https://starlight-view-modes.netlify.app/configuration/#presentationmodesettings) option.
  
  To disable Presentation Mode, set the `presentationModeSettings.enabled` option to `false`:
  
  ```js
  starlightViewModes({
    presentationModeSettings: {
      enabled: false,
    },
  }),
  ```

- [#203](https://github.com/trueberryless-org/starlight-view-modes/pull/203) [`599bb3f`](https://github.com/trueberryless-org/starlight-view-modes/commit/599bb3fed32dce3960e14b78915030da80b69414) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Stays within the same section when switching between view modes, including from custom switchers built using the [View Modes Data](https://starlight-view-modes.netlify.app/view-modes-data/).

### Patch Changes

- [#203](https://github.com/trueberryless-org/starlight-view-modes/pull/203) [`599bb3f`](https://github.com/trueberryless-org/starlight-view-modes/commit/599bb3fed32dce3960e14b78915030da80b69414) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Fixes view mode links to pages not rendered from the docs content collection, e.g. pages added by other plugins, which are now opened in the default view mode.

- [#203](https://github.com/trueberryless-org/starlight-view-modes/pull/203) [`599bb3f`](https://github.com/trueberryless-org/starlight-view-modes/commit/599bb3fed32dce3960e14b78915030da80b69414) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Fixes the view mode switcher text of the page title being included in search results.

- [#203](https://github.com/trueberryless-org/starlight-view-modes/pull/203) [`599bb3f`](https://github.com/trueberryless-org/starlight-view-modes/commit/599bb3fed32dce3960e14b78915030da80b69414) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Fixes Zen Mode layouts without header on small screens, and prevents being unable to leave [Zen Mode](https://starlight-view-modes.netlify.app/zen/) on pages with a hero. Splash pages are no longer available in Zen Mode.

## 0.14.1

### Patch Changes

- [#202](https://github.com/trueberryless-org/starlight-view-modes/pull/202) [`a8adee3`](https://github.com/trueberryless-org/starlight-view-modes/commit/a8adee3d9e2497b214cbe6c5b69c559097313412) Thanks [@trueberryless-bot](https://github.com/trueberryless-bot)! - Fixes the types of the `title` and `switchToText` properties of the [view modes data](https://starlight-view-modes.netlify.app/view-modes-data/) which are translated strings and not translation keys.

## 0.14.0

### Minor Changes

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Adds support for Astro v7, drops support for Astro v6.
  
  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.42.0`.
  
  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.42.0) to update your project.

### Patch Changes

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes absolute links using a protocol other than HTTP(S), e.g. `mailto:` or `tel:` links, being prefixed with the view mode path in Zen mode pages.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes Zen mode keyboard shortcuts being registered when Zen mode is disabled.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Removes the `is-absolute-url`, `pagefind`, `rehype-parse`, `rehype-stringify`, and `unified` dependencies and refactors internal logic to small pure functions for improved maintainability.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes the default browser behavior of a Zen mode [keyboard shortcut](https://starlight-view-modes.netlify.app/configuration/#keyboardshortcut) not being prevented when switching view modes.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes the search button being displayed when [Pagefind](https://starlight.astro.build/reference/configuration/#pagefind) is disabled in the Starlight configuration.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes the `Search` component override rendering a copy of an older version of the Starlight `Search` component by now rendering the default Starlight `Search` component and only adding the view modes behavior on top of it.
  
  If you have a custom `Search` component override in your Starlight project, make sure to render both the default Starlight `Search` component and the `starlight-view-modes/components/Search.astro` component, like for all other [component overrides](https://starlight-view-modes.netlify.app/getting-started/#component-overrides).

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes the `title` and `switchToText` properties of the [view modes data](https://starlight-view-modes.netlify.app/view-modes-data/) being UI string keys instead of translated strings.

- [#200](https://github.com/trueberryless-org/starlight-view-modes/pull/200) [`e455605`](https://github.com/trueberryless-org/starlight-view-modes/commit/e455605b6246e2bbe6561909986219f74130ba97) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes Simplified Chinese UI translations not being used by keying them with the `zh-CN` language tag.

## 0.13.1

### Patch Changes

- [#157](https://github.com/trueberryless-org/starlight-view-modes/pull/157) [`1489f6a`](https://github.com/trueberryless-org/starlight-view-modes/commit/1489f6a784fcb031d250715ddd8aa035b768b0af) Thanks [@trueberryless](https://github.com/trueberryless)! - Downgrade pagefind to 1.3.0 and remove CSS import statement in Search override component to fix Search UI issues

## 0.13.0

### Minor Changes

- [#139](https://github.com/trueberryless-org/starlight-view-modes/pull/139) [`49999ca`](https://github.com/trueberryless-org/starlight-view-modes/commit/49999ca44a988b964d1883480d7a9a50c1e16656) Thanks [@trueberryless](https://github.com/trueberryless)! - Adds support for Astro v6, drops support for Astro v5.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.38.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.38.0) to update your project.

## 0.12.0

### Minor Changes

- [#129](https://github.com/trueberryless-org/starlight-view-modes/pull/129) [`111a50a`](https://github.com/trueberryless-org/starlight-view-modes/commit/111a50a725b9fbea1d9dcab4935b610e5ed2d0aa) Thanks [@trueberryless](https://github.com/trueberryless)! - **⚠️ BREAKING CHANGE**: The minimum supported version of Starlight is now version `0.34.0`. But this time I really bump the peer dependency 😅

### Patch Changes

- [#131](https://github.com/trueberryless-org/starlight-view-modes/pull/131) [`59679cb`](https://github.com/trueberryless-org/starlight-view-modes/commit/59679cb355bd916c5bbe2339881af73e06254f49) Thanks [@trueberryless](https://github.com/trueberryless)! - Add view mode switcher near site title on mobile when header is disabled to prevent softlocking.

- [#129](https://github.com/trueberryless-org/starlight-view-modes/pull/129) [`111a50a`](https://github.com/trueberryless-org/starlight-view-modes/commit/111a50a725b9fbea1d9dcab4935b610e5ed2d0aa) Thanks [@trueberryless](https://github.com/trueberryless)! - **Internal refactoring**: Migrate to SCSS for better maintainability. Nothing changes for the consumer as the SCSS files are precompiled to CSS before publishing to avoid unnecessary dependencies.

- [#129](https://github.com/trueberryless-org/starlight-view-modes/pull/129) [`111a50a`](https://github.com/trueberryless-org/starlight-view-modes/commit/111a50a725b9fbea1d9dcab4935b610e5ed2d0aa) Thanks [@trueberryless](https://github.com/trueberryless)! - The minimum supported version of Starlight is now version `0.32.6` (surpassed by CSS layers changes anyway a.k.a. `0.34.0`) because internals got refactored to use the [new simplified `isFallback` passing type](https://github.com/withastro/starlight/pull/3030).

## 0.11.1

### Patch Changes

- [#122](https://github.com/trueberryless-org/starlight-view-modes/pull/122) [`2490bd7`](https://github.com/trueberryless-org/starlight-view-modes/commit/2490bd79bff5ec9dd08d6596ea5366af4db66568) Thanks [@trueberryless-org](https://github.com/apps/trueberryless-org)! - Setups trusted publishing using OpenID Connect (OIDC) authentication — no code changes.

## 0.11.0

### Minor Changes

- [#94](https://github.com/trueberryless-org/starlight-view-modes/pull/94) [`b29302d`](https://github.com/trueberryless-org/starlight-view-modes/commit/b29302dc5f40de8c5aa6582ea7b0c5b7da2075ab) Thanks [@trueberryless](https://github.com/trueberryless)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.34.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

- [#94](https://github.com/trueberryless-org/starlight-view-modes/pull/94) [`b29302d`](https://github.com/trueberryless-org/starlight-view-modes/commit/b29302dc5f40de8c5aa6582ea7b0c5b7da2075ab) Thanks [@trueberryless](https://github.com/trueberryless)! - Groups all of the Starlight View Modes plugin CSS declarations into a single `view-modes` [cascade layer](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers).

  This change aligns with the Starlight CSS architecture and allows for easier customization of the Starlight View Modes plugin CSS as any custom unlayered CSS will override the default styles. If you are using cascade layers in your custom CSS, you can use the [`@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) CSS at-rule to define the order of precedence for different layers including the ones used by Starlight and the Starlight View Modes plugin.

  Make sure to check your site’s appearance when upgrading to make sure there are no style regressions caused by this change.

### Patch Changes

- [#94](https://github.com/trueberryless-org/starlight-view-modes/pull/94) [`47604f7`](https://github.com/trueberryless-org/starlight-view-modes/commit/47604f7942e050a141502d74617a151118ae8404) Thanks [@trueberryless](https://github.com/trueberryless)! - Fix accessibility text for switch icons in the social icons and page title

- [#94](https://github.com/trueberryless-org/starlight-view-modes/pull/94) [`893b05b`](https://github.com/trueberryless-org/starlight-view-modes/commit/893b05bfc9fa6edd6d9cedb175f134e4884cc511) Thanks [@trueberryless](https://github.com/trueberryless)! - Fix Page Title grid column width for switching back to normal mode.

## 0.10.2

### Patch Changes

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`02fd185`](https://github.com/trueberryless-org/starlight-view-modes/commit/02fd18535bba2c3b1021ff9579ff42e08cd589ab) Thanks [@trueberryless](https://github.com/trueberryless) and [@HiDeoo](https://github.com/HiDeoo)! - Make translations more flexible with specific switchTo fields for each mode

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`a5dd659`](https://github.com/trueberryless-org/starlight-view-modes/commit/a5dd659832e9dd0e2b53c167729aac969eeace01) Thanks [@ztxone](https://github.com/ztxone)! - Add Russian UI translation

- [#74](https://github.com/trueberryless-org/starlight-view-modes/pull/74) [`3afd0ae`](https://github.com/trueberryless-org/starlight-view-modes/commit/3afd0ae4d12c33f64a478fd72fbc7af4c8601d62) Thanks [@ArmandPhilippot](https://github.com/ArmandPhilippot)! - Add French UI translation

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`ed54f20`](https://github.com/trueberryless-org/starlight-view-modes/commit/ed54f20df8dd17e7f1bb8cea430da3727522ee1f) Thanks [@Waxer59](https://github.com/Waxer59)! - Add Spanish UI translation

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`a5dd659`](https://github.com/trueberryless-org/starlight-view-modes/commit/a5dd659832e9dd0e2b53c167729aac969eeace01) Thanks [@NinuzIBZ](https://github.com/NinuzIBZ)! - Add Italien UI translation

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`ed54f20`](https://github.com/trueberryless-org/starlight-view-modes/commit/ed54f20df8dd17e7f1bb8cea430da3727522ee1f) Thanks [@yanthomasdev](https://github.com/yanthomasdev)! - Add Portuguese UI translation

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`aa3b925`](https://github.com/trueberryless-org/starlight-view-modes/commit/aa3b9252d941fe48d02636f73eb1390795203f86) Thanks [@jsparkdev](https://github.com/jsparkdev)! - Add Korean UI translation

- [#76](https://github.com/trueberryless-org/starlight-view-modes/pull/76) [`163d0d0`](https://github.com/trueberryless-org/starlight-view-modes/commit/163d0d0009ae28700bfd7c4410ad7a0abd9795d8) Thanks [@Nin3lee](https://github.com/Nin3lee)! - Add Chinese UI translation

## 0.10.1

### Patch Changes

- [#82](https://github.com/trueberryless-org/starlight-view-modes/pull/82) [`5ff48fa`](https://github.com/trueberryless-org/starlight-view-modes/commit/5ff48fac8c6ac5ef4c717b2c8ee1d77bf6179f52) Thanks [@trueberryless](https://github.com/trueberryless)! - Fix search results being undefined

## 0.10.0

### Minor Changes

- [#69](https://github.com/trueberryless-org/starlight-view-modes/pull/69) [`935ead3`](https://github.com/trueberryless-org/starlight-view-modes/commit/935ead36c5b5212bdc1bcbb058d1d2fbdbed4bf0) Thanks [@trueberryless](https://github.com/trueberryless)! - Add support for keyboard shortcuts to switch between modes

- [#64](https://github.com/trueberryless-org/starlight-view-modes/pull/64) [`71ae703`](https://github.com/trueberryless-org/starlight-view-modes/commit/71ae703f88d9e1a65e02822e67f68ce9b34e157a) Thanks [@trueberryless](https://github.com/trueberryless)! - Add support for [multilingual sites](https://starlight.astro.build/guides/i18n/).

## 0.9.0

### Minor Changes

- [#60](https://github.com/trueberryless-org/starlight-view-modes/pull/60) [`bc9eb6b`](https://github.com/trueberryless-org/starlight-view-modes/commit/bc9eb6b31f7f2b22ac52bdc95d28aa448df5141d) Thanks [@trueberryless](https://github.com/trueberryless)! - Adds a route data object accessible on Starlight pages using `Astro.locals.starlightViewModes` containing information about all the modes available on the current page. This can be useful to create custom view modes switchers or just access additional data about the view modes.

  See the [“View Modes Data” guide](https://starlight-view-modes.netlify.app/view-modes-data/) for more information.

### Patch Changes

- [#60](https://github.com/trueberryless-org/starlight-view-modes/pull/60) [`bc9eb6b`](https://github.com/trueberryless-org/starlight-view-modes/commit/bc9eb6b31f7f2b22ac52bdc95d28aa448df5141d) Thanks [@trueberryless](https://github.com/trueberryless)! - Fix sidebar showing elements that are excluded from mode

## 0.8.1

### Patch Changes

- [#53](https://github.com/trueberryless-org/starlight-view-modes/pull/53) [`3358d48`](https://github.com/trueberryless-org/starlight-view-modes/commit/3358d480efa95c4d5c9c91d33abd7e6a2f3c3292) Thanks [@trueberryless](https://github.com/trueberryless)! - Add support for Astro's [base option](https://docs.astro.build/en/reference/configuration-reference/#base)

## 0.8.0

Thanks to [@HiDeoo](https://github.com/HiDeoo) for reviewing the upgrade and overwork PR and ensuring everything works smoothly with no missing elements or logic! 🚀

### Minor Changes

- [#19](https://github.com/trueberryless-org/starlight-view-modes/pull/19) [`a16ce2e`](https://github.com/trueberryless-org/starlight-view-modes/commit/a16ce2ecafcdb557402b7390ae2531a84de03554) Thanks [@trueberryless](https://github.com/trueberryless)! - > ⚠️ **DISCLAIMER:** This plugin has been overworked completely and now works very different under the hoods. These has many benefits, like huge performance improvements because there is no more JavaScript, but there are still some things which are not supported in this release, namely **multilingual websites**.

  > If your website somehow configures the [`defaultLocale`](https://starlight.astro.build/reference/configuration/#defaultlocale) or [`locales` object](https://starlight.astro.build/reference/configuration/#locales) in any way, this plugin doesn't guarantee any support yet. This feature will hopefully be added in a future release.
  >
  > So please don't upgrade or temporarily disable this plugin if your website doesn't use the [`root` locale](https://starlight.astro.build/reference/configuration/#root-locale)!

- [#19](https://github.com/trueberryless-org/starlight-view-modes/pull/19) [`a16ce2e`](https://github.com/trueberryless-org/starlight-view-modes/commit/a16ce2ecafcdb557402b7390ae2531a84de03554) Thanks [@trueberryless](https://github.com/trueberryless)! - ⚠️ **BREAKING CHANGE:** The configuration options were completely built from the ground up, there is no backwards compability, please check out the [new configuration options](https://starlight-view-modes.netlify.app/configuration/).

- [#19](https://github.com/trueberryless-org/starlight-view-modes/pull/19) [`a16ce2e`](https://github.com/trueberryless-org/starlight-view-modes/commit/a16ce2ecafcdb557402b7390ae2531a84de03554) Thanks [@trueberryless](https://github.com/trueberryless)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.32.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```
