// CSP 設定方式二：透過 Vite 開發伺服器設定
// vite.config.ts

import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
  plugins: [vue()],
  server: {
    headers: {
      "Content-Security-Policy": [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "connect-src 'self' http://localhost:*"
      ].join("; ")
    }
  }
})

// 優點：
// - 開發階段就能測試 CSP
// - 不需要後端
//
// 缺點：
// - 只在開發環境有效
// - 正式環境還是要另外設定
