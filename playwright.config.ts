import { defineConfig, devices } from '@playwright/test';

// Set PW_CHROMIUM_ONLY=1 where WebKit is not installed (the iPhone project then runs on Chromium).
const chromiumOnly = !!process.env.PW_CHROMIUM_ONLY;
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'off',
    launchOptions: executablePath ? { executablePath } : {},
  },
  projects: [
    {
      name: 'iphone',
      use: { ...devices['iPhone 14'], ...(chromiumOnly ? { browserName: 'chromium', defaultBrowserType: 'chromium' } : {}) },
    },
    { name: 'pixel', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    port: 4173,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
