# Repro: skip tags on CSF Next `.test()` children are ignored

A `skip` tag placed on a `story.test()` child is silently ignored by
`@storybook/addon-vitest`, so the child test still runs even when the addon is
configured to skip that tag. Story-level `skip` tags work correctly.

Standalone Storybook project using only published npm packages. The bug is
demonstrated by running the public Storybook test runner (Vitest browser mode),
not by inspecting internals.

## What it shows

`src/Button.stories.tsx` (CSF Next / CSF Factories syntax) defines:

```tsx
export const Primary = meta.story({});

Primary.test('runs normally', async () => {});

Primary.test('should be skipped via skip tag', { tags: ['skip'] }, async () => {
  throw new Error('this child should have been skipped');
});

export const SkippedStory = meta.story({
  tags: ['skip'],
  play: async () => {
    throw new Error('this story should have been skipped');
  },
});
```

`vitest.config.ts` configures the addon as `tags: { skip: ['skip'] }`, so
anything tagged `skip` should be excluded from the run.

Expected: `SkippedStory` and the `should be skipped via skip tag` child are
both skipped; only `runs normally` executes.

Actual: `SkippedStory` is correctly skipped (story-level skip works), but the
`should be skipped via skip tag` **child runs anyway** and fails on its
`throw` — proving the child's `skip` tag was never honored.

## Run

```bash
cd csf-test-skip
yarn               # or npm install / pnpm install
npx playwright install chromium
yarn test-storybook
```

You should see the `should be skipped via skip tag` test FAIL (it ran despite
its `skip` tag), while `SkippedStory` is reported as skipped.

## Root cause

In `code/core/src/csf-tools/vitest-plugin/transformer.ts`
(`getDescribeStatementForStory`), each `.test()` child is emitted with a
hardcoded `skipTags: []`, while the parent "base story" receives the real
`tags.skip` filter. The runtime skip check in
`code/addons/vitest/src/vitest-plugin/test-utils.ts`
(`skipTags?.some((tag) => composedStory.tags.includes(tag))`) therefore never
fires for children, regardless of their own tags.
