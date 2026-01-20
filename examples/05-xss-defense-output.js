// XSS 防禦：輸出編碼（Output Encoding）
// 在把資料放進 HTML 時做轉換

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

app.get("/search", (req, res) => {
  const keyword = escapeHtml(req.query.q)
  const results = searchPatients(req.query.q)
  res.send(`
    <h1>搜尋結果：${keyword}</h1>
    <ul>${results.map((r) => `<li>${escapeHtml(r.name)}</li>`).join("")}</ul>
  `)
})

// 這樣就算資料裡有 <script>，也會被顯示成文字
// 而不是被當成 HTML 執行
