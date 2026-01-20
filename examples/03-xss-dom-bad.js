// DOM-based XSS 攻擊範例
// 攻擊完全發生在瀏覽器端，不需要經過伺服器

// 前端程式碼（危險的寫法）
const params = new URLSearchParams(window.location.search)
const department = params.get("dept")
document.getElementById("title").innerHTML = `${department} 候診名單`

// 攻擊方式：
// 攻擊者把網址改成：
// ?dept=<img src=x onerror=alert('XSS')>
// 就能讓任何點擊這個連結的人執行任意 JavaScript
//
// 為什麼用 <img onerror> 而不是 <script>？
// 因為動態插入的 <script> 標籤不會被執行
// 但 <img> 的 onerror 事件會
