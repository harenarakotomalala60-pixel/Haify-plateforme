import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'mg.haify.app',
  appName: 'HAIFY',
  webDir: 'dist',
  // HAIFY's production site remains the source of truth for lessons,
  // authentication and server-side APIs while the Android wrapper is online.
  server: {
    url: 'https://haify-plateforme.vercel.app',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
