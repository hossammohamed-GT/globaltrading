import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env['PREVIEW_URL'] || 'http://localhost:4200',
    browserName: 'chromium',
    launchOptions: {
      executablePath: process.env['CHROMIUM_EXECUTABLE_PATH'],
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
  },
});
