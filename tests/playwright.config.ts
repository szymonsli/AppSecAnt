import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './api',
  use: {
    baseURL: process.env.API_BASE_URL ?? 'http://127.0.0.1:8000',
  },
});
