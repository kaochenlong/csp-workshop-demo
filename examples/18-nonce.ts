// Nonce 機制
// 讓你可以安全地使用 inline script

import express from "express"
import { expressCspHeader, NONCE, SELF } from "express-csp-header"

const app = express()

// 設定 CSP 並啟用 nonce
app.use(
  expressCspHeader({
    directives: {
      "default-src": [SELF],
      "script-src": [SELF, NONCE], // NONCE 會被替換成實際的 nonce 值
      "style-src": [SELF, NONCE]
    }
  })
)

app.get("/", (req, res) => {
  // req.nonce 包含了這次請求產生的 nonce 值
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <!-- 這段 script 會被執行，因為有正確的 nonce -->
        <script nonce="${req.nonce}">
          console.log('這段 script 會被執行')
        </script>
      </head>
      <body>
        <h1>Hello</h1>
        <!-- 這段 script 不會被執行，因為沒有 nonce -->
        <script>
          console.log('這段 script 不會被執行')
        </script>
      </body>
    </html>
  `)
})

// Response Header 範例：
// Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-pSQ9TwXOMI+HezKshnuRaw=='; style-src 'self' 'nonce-pSQ9TwXOMI+HezKshnuRaw=='

// Nonce 的運作原理：
// 1. 伺服器每次回應請求時，產生一個隨機的 nonce 值
// 2. 把這個 nonce 值加到 CSP Header 裡
// 3. 同時把這個 nonce 值加到允許執行的 <script> 標籤上
// 4. 瀏覽器只會執行帶有正確 nonce 的 script
//
// 因為 nonce 每次請求都不一樣，攻擊者沒辦法事先知道正確的值
// 所以注入的惡意程式碼就不會被執行

// 注意事項：
// - Nonce 需要後端動態產生，純前端專案沒辦法用
// - 每個 inline script 都要加上 nonce 屬性
// - nonce 值要夠長（至少 128 bits）且要用密碼學安全的隨機數產生器

app.listen(3000)
