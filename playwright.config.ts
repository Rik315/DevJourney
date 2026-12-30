import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'./tests',testMatch:'**/*.spec.ts',workers:1,timeout:65000,
 use:{launchOptions:{executablePath:process.env.CHROMIUM_PATH},baseURL:'http://127.0.0.1:3000'},
 webServer:[
  {command:'node tests/auth-server.mjs',url:'http://127.0.0.1:54329'},
  {command:'npm run start -- -H 127.0.0.1',port:3000,timeout:60000,
   env:{NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:54329',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'test-key',SUPABASE_SERVICE_ROLE_KEY:'',DEVJOURNEY_ORIGIN:''}}
 ]
})
