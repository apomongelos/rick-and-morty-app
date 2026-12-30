const { getDefaultConfig } = require('expo/metro-config');
const {
  withStorybook,
} = require('@storybook/react-native/metro/withStorybook');

const config = getDefaultConfig(__dirname);

// Con EXPO_PUBLIC_STORYBOOK_ENABLED distinto de 'true', Metro reemplaza
// Storybook por módulos vacíos y no entra en el bundle de la app.
module.exports = withStorybook(config, {
  enabled: process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true',
  configPath: './.rnstorybook',
});
