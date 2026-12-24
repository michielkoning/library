# Working on @m11g/library

## Component changes

- Use pnpm and keep `package.json` and `pnpm-lock.yaml` in sync. After resolving dependency conflicts, verify with `pnpm install --frozen-lockfile`.
- Use `src/components/Name/Name.vue` and `Name.test.ts` in the same folder. Keep form controls under `src/components/Forms/Name/`. Match the exact path casing used on Linux.
- Keep public exports in `src/index.ts`. When moving components, check imports in other components, `src/App.vue`, and `src/views/`.
- Put static component styles in the Vue style block. Inline declarations in templates can trigger Stylelint's `no-invalid-position-declaration` rule.

## Storybook

- Keep a small `Name.stories.ts` beside each component, including form controls. Update it when props, slots, or interactions change. Follow `AppButton.stories.ts` for typed args and `AppTabs.stories.ts` for named slots.
- Follow the README sidebar table and the order in `.storybook/main.ts` (Core, Wrappers, Buttons, Forms, Overlays, Disclosure, Feedback). Use `Group/ComponentName` in the meta title. Form stories inherit `Forms` from their folder. Keep both wrappers in Wrappers and AppPagination in Buttons. Preserve existing story IDs and export names when regrouping.
- Keep reference pages in `.storybook/pages/` and use the `Core` sidebar group. Follow `Typography.stories.ts` for the `Core/Typography` example. Keep these pages separate from the published components.
- Keep `Default` minimal. Omit optional props such as placeholders, sizes, and autocomplete unless needed for the example. For components with a `variant` prop, add a named story per variant. Share text and other props through `meta.args` so only the variant changes.
- Use community arts, gallery, or workshop examples. Avoid shopping, delivery, and booking copy. Include enough content to exercise wrapping in dialogs, tabs, and expandable sections. Use `<app-button>` for story triggers and preserve the attributes that connect triggers to their targets.
- Use a separate named story for a composed example. For instance, the SummaryDetails `Accordion` story groups three instances with the same `name`.
- Reuse the theme and in-memory router in `.storybook/preview.ts`. Keep `.storybook/main.ts` independent of the library build plugins and align its `@` alias and Vue compiler options with `vite.config.ts`.
- Both builds use `filterKnownWarnings` from `vite-plugin-filter-warnings.ts` for known Vue and Lightning CSS diagnostics. Keep filters narrow and investigate new warnings before extending them.
- Use `pnpm storybook` to check interactions in a browser. Run `pnpm type-check` and `pnpm build-storybook` for story or configuration changes. After regrouping, verify titles and IDs in `storybook-static/index.json`. Keep generated `storybook-static/` files out of Git. The CLI maintains `.storybook/storybook.lock`.

## Verification

- Start with a focused test such as `pnpm test AppButton`. Use Vitest, Vue Test Utils, and jsdom. Exercise observable behavior and edge cases. Keep tests independent of live services and wall-clock timing.
- Use `*.test.ts` so `tsconfig.vitest.json` checks tests separately from the library build. For coverage work, run `pnpm test:coverage` and inspect the affected files and branches. Keep generated reports out of Git.
- Before a release push, run `pnpm test`, `pnpm lint`, and `pnpm build` in that order. The build includes type checking. Report which checks ran locally and which ran on GitHub.
- Inspect `git status --short` before and after lint. It applies fixes across the repository and runs Oxfmt. Review changes before staging and preserve unrelated work. If the working tree already contains unrelated edits, use an isolated checkout for release verification.
- Verify that lint leaves the proposed commit clean. Fix and commit formatting drift when in scope. Keep pnpm's publish-time Git checks enabled.

## Releases

- Treat a push or merge to `main` as a release action, even for docs. The workflow in `.github/workflows/release.yml` handles the patch bump, npm publication, version commit, tag, and GitHub release. Leave versioning to the workflow.
- For an authorized push, record the pushed SHA and use `gh run list --commit <sha>` to identify its run. Follow it with `gh run watch <run-id> --exit-status`. The branch can advance to an automated `[skip ci]` commit during publication.
- On failure, inspect `gh run view <run-id> --attempt <number> --log-failed`. Check which steps completed before considering a retry. Publishing can succeed before the tag or GitHub release fails.
- Verify the expected tag with `gh release view <tag>` and the registry with `npm view @m11g/library version --prefer-online`. If the registry lags, recheck after a short delay. Avoid triggering a duplicate release.
