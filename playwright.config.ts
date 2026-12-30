import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'./tests',testMatch:'**/*.spec.ts',workers:1,
  use:{launchOptions:{executablePath:process.env.CHROMIUM_PATH},baseURL:'http://127.0.0.1:3000'},
  webServer:{command:'npm run start -- -H 127.0.0.1',port:3000,timeout:60000}
})
