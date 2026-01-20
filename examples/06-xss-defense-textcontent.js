// XSS 防禦：避免使用 innerHTML
// 改用 textContent 或框架提供的安全方法

// 危險的寫法
element.innerHTML = userInput

// 安全的寫法
element.textContent = userInput

// Vue 的 v-text 也是安全的
// <span v-text="userInput"></span>

// React 的 JSX 預設也會做編碼
// <span>{userInput}</span>

// 如果真的需要渲染 HTML，要用框架提供的安全方法
// Vue: v-html（但要確保內容是安全的）
// React: dangerouslySetInnerHTML（名字就在提醒你這很危險）
