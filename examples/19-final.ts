// 完整的 CSP 設定範例
// 診間叫號系統的 vite.config.ts

import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: {
    headers: {
      "Content-Security-Policy": [
        // 預設只允許同網域
        "default-src 'self'",

        // JavaScript 只允許同網域
        "script-src 'self'",

        // CSS 允許同網域和 inline（Tailwind 需要）
        "style-src 'self' 'unsafe-inline'",

        // 圖片允許同網域和 data URI
        "img-src 'self' data:",

        // API 請求只允許同網域
        "connect-src 'self'",

        // 字型只允許同網域
        "font-src 'self'",

        // 不允許被 iframe 嵌入（防 Clickjacking）
        "frame-ancestors 'none'",

        // 表單只能提交到同網域（防表單劫持）
        "form-action 'self'",

        // 自動把 HTTP 升級成 HTTPS
        "upgrade-insecure-requests"
      ].join("; ")
    }
  }
})

// 測試 CSP 是否生效：
// 1. 啟動開發伺服器：npm run dev
// 2. 打開 Chrome DevTools 的 Network 面板
// 3. 檢查 Response Headers 是否有 CSP
// 4. 在 Console 執行：
//    const script = document.createElement('script')
//    script.src = 'https://evil.com/malware.js'
//    document.body.appendChild(script)
// 5. 應該會看到 CSP 錯誤訊息

// 正式環境建議：
// 1. 把 CSP 設定移到後端或 Nginx
// 2. 如果需要 inline script，使用 nonce 機制
// 3. 設定 report-uri 收集違規報告
// 4. 先用 Content-Security-Policy-Report-Only 測試
