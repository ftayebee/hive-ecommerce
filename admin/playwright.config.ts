import { defineConfig, devices } from '@playwright/test'

// E2E runs against a static generate of the admin (separate .output-e2e folder) served with an
// SPA fallback and the Content-Security-Policy from the generated .htaccess. The API base is this same origin and every /v1 call is mocked with page.route,
// so no backend is needed.
const PORT = 3199
const ORIGIN = `http://127.0.0.1:${PORT}`

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: ORIGIN,
    trace: 'retain-on-failure',
    // Software WebGL is slow on CI machines; specs opt back in to motion where they test the hive.
    reducedMotion: 'reduce',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npx nuxt generate && node scripts/csp-hashes.mjs && node tests/e2e/serve.mjs .output-e2e/public ${PORT}`,
    url: ORIGIN,
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
    env: { ADMIN_OUTPUT_DIR: '.output-e2e', NUXT_PUBLIC_API_BASE: ORIGIN },
  },
})
