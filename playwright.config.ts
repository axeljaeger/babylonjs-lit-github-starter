import { defineConfig } from '@playwright/test';

const url = 'http://localhost:4173';

export default defineConfig({
  testDir: './e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: url,
    trace: 'retain-on-failure',
  },
  // The test runs against the optimized build, like the published app
  webServer: {
    command: 'npm run build && npm run preview',
    url,
    reuseExistingServer: true,
  },
});
