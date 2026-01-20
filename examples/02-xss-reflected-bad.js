// Reflected XSS 攻擊範例
// 攻擊者把惡意程式碼藏在網址裡，伺服器直接「反射」回網頁

// 後端 API（危險的寫法）
app.get("/search", (req, res) => {
  const keyword = req.query.q
  const results = searchPatients(keyword)
  // 直接把搜尋關鍵字放進 HTML 裡
  res.send(`
    <h1>搜尋結果：${keyword}</h1>
    <ul>${results.map((r) => `<li>${r.name}</li>`).join("")}</ul>
  `)
})

// 攻擊方式：
// 攻擊者把網址改成：
// /search?q=<script>alert('XSS')</script>
// 然後用短網址包裝，寄給護理人員說「這是今天要處理的病患名單」
// 護理人員一點開，惡意程式碼就執行了
