import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  timeout: 35_000,
  use: {
    baseURL: process.env.SITE_BASE_URL || 'http://127.0.0.1:3148',
    reducedMotion: 'reduce',
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : undefined,
  },
  webServer: process.env.SITE_BASE_URL ? undefined : {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3148',
    url: 'http://127.0.0.1:3148',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], defaultBrowserType: 'chromium', viewport: { width: 390, height: 844 } } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});
