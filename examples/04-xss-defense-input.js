// XSS 防禦：輸入過濾（Input Validation）
// 在資料進入系統時就做檢查

import DOMPurify from "dompurify"

app.post("/api/announcements", (req, res) => {
  const { content } = req.body
  // 過濾掉危險的 HTML
  const safeContent = DOMPurify.sanitize(content)
  db.query("INSERT INTO announcements (content) VALUES (?)", [safeContent])
})

// DOMPurify 會移除危險的標籤和屬性
// 例如 <script>、onerror、onclick 等
// 但保留安全的格式標籤如 <b>、<i>、<p> 等
