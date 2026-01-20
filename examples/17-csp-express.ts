// CSP 設定方式四：Express.js 設定
// 適合有後端或 BFF 的專案

import express from "express"

const app = express()

// 方法一：手動設定
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "connect-src 'self' https://api.hospital.com",
      "frame-ancestors 'none'"
    ].join("; ")
  )
  next()
})

// 方法二：使用 helmet 套件（推薦）
import helmet from "helmet"

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'", "https://api.hospital.com"],
      frameAncestors: ["'none'"]
    }
  })
)

// 優點：
// - 可以根據請求動態調整 CSP
// - 可以使用 nonce 機制
// - 可以設定 report-uri 收集違規報告
//
// 注意：
// - helmet 套件預設會設定很多安全 Header，不只是 CSP
// - 如果只想設定 CSP，可以用 helmet.contentSecurityPolicy() 而不是 helmet()
