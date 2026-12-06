import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.torunga.app',
  appName: 'Torunga',
  webDir: 'www',
  server: { androidScheme: 'http', cleartext: true }
};

export default config;
