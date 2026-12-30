import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'./tests',testMatch:'**/*.spec.ts',workers:1,
  use:{baseURL:'http://localhost:3000'},
  webServer:{command:'npm run start',port:3000,timeout:60000}
})