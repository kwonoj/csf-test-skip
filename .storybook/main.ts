import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-vitest'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  features: {
    // Using csf-next factory based test syntax
    // https://storybook.js.org/docs/api/csf/csf-next
    experimentalTestSyntax: true,
  },
};

export default config;
