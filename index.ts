import { registerRootComponent } from 'expo';

import StorybookUIRoot from './.rnstorybook';
import App from './app/App';

// Con EXPO_PUBLIC_STORYBOOK_ENABLED=true (npm run storybook:device) se abre
// Storybook on device en lugar de la app.
const isStorybook = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(isStorybook ? StorybookUIRoot : App);
