import type { StorybookConfig } from '@storybook/react-native';

// Mismas stories que el Storybook web (.storybook/main.ts)
const main: StorybookConfig = {
  stories: [
    '../shared/**/*.stories.?(ts|tsx)',
    '../modules/**/*.stories.?(ts|tsx)',
  ],
};

export default main;
