import path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { StorybookConfig } from '@storybook/react-native-web-vite';
import remarkGfm from 'remark-gfm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const config: StorybookConfig = {
  stories: [
    // Páginas de documentación, en el orden en que aparecen en el menú
    '../shared/ui/docs/Introduction.mdx',
    '../shared/ui/docs/Accessibility.mdx',
    '../shared/**/*.stories.@(ts|tsx)',
    '../modules/**/*.stories.@(ts|tsx)',
  ],
  // Archivos de Inter para el @font-face de preview-head.html
  staticDirs: [
    {
      from: '../node_modules/@expo-google-fonts/inter',
      to: '/fonts/inter',
    },
  ],
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      modulesToTranspile: ['react-native-safe-area-context'],
    },
  },
  viteFinal: async viteConfig => {
    viteConfig.resolve = viteConfig.resolve ?? {};
    viteConfig.resolve.alias = {
      ...(viteConfig.resolve.alias as Record<string, string>),
      // Mismos alias que tsconfig.json
      '@app': path.join(root, 'app'),
      '@modules': path.join(root, 'modules'),
      '@shared': path.join(root, 'shared'),
      '@characters': path.join(root, 'modules/characters'),
      '@favorites': path.join(root, 'modules/favorites'),
    };
    return viteConfig;
  },
  addons: [
    {
      name: '@storybook/addon-docs',
      // Tablas de markdown (GFM) en las páginas .mdx
      options: {
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    // Panel "Design": muestra el frame de Figma al lado de cada story
    '@storybook/addon-designs',
  ],
};

export default config;
