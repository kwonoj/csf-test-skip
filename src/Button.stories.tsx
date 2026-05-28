import preview from '../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  args: { children: 'Click me' },
});

export const Primary = meta.story({});

// A normal child test: should always run.
Primary.test('runs normally', async () => {});

// A child test tagged `skip`, but still runs
Primary.test('should be skipped via skip tag', { tags: ['skip'] }, async () => {
  throw new Error(
    'This .test() child is tagged `skip` but still ran. ' +
      'Skip tags on .test() children are not honored by addon-vitest.'
  );
});

// Control: story-level skip works today. This story is tagged `skip` and is
// correctly excluded from the run, so its throwing play function never fires.
export const SkippedStory = meta.story({
  tags: ['skip'],
  play: async () => {
    throw new Error('A story-level skip tag should have excluded this story.');
  },
});
