# 🔍 调试登录问题

## 📋 检查清单

### 1. 检查 Vercel 环境变量

**必须设置以下环境变量：**

```
SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
VITE_GEMINI_API_KEY=你的_Gemini_API_Key
NODE_ENV=production
```

**设置步骤：**
1. Vercel Dashboard → Settings → Environment Variables
2. 添加所有变量
3. **重新部署**

---

### 2. 检查 API 连接

**在浏览器控制台（F12）查看：**

1. 打开浏览器开发者工具（F12）
2. 切换到 "Console" 标签
3. 尝试登录
4. 查看日志：
   - `[Frontend] Attempting to login...`
   - `[Frontend] API Base URL: ...`
   - `[Frontend] Response status: ...`

**如果看到错误：**
- `Failed to fetch` → API 连接失败
- `404` → API 路由不存在
- `500` → 服务器错误

---

### 3. 检查 Vercel 日志

**查看服务器日志：**

1. Vercel Dashboard → Deployments
2. 选择最新部署
3. 点击 "Function Logs"
4. 查看日志：
   - `[Supabase] Initializing...`
   - `[Supabase] Client created successfully`
   - `[API] POST /api/user...`
   - `[Supabase] getOrCreate called...`

**如果看到错误：**
- `Supabase credentials not found` → 环境变量未设置
- `Error creating user` → Supabase 连接失败
- `PGRST116` → 表不存在或 RLS 策略问题

---

### 4. 检查 Supabase 数据库

**确认数据库表存在：**

1. 访问: https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn
2. Table Editor → 确认 `users` 表存在
3. 如果不存在，运行 SQL 脚本

**检查 RLS 策略：**
1. Authentication → Policies
2. 确认 `users` 表有允许所有操作的策略

---

### 5. 测试 API 端点

**直接测试 API：**

在浏览器控制台运行：

```javascript
fetch('/api/user', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'test' })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

**应该返回：**
```json
{
  "userId": "test",
  "username": "test"
}
```

---

## 🐛 常见问题

### 问题 1: "Failed to fetch"

**原因**: API 路由不存在或 CORS 问题

**解决方法**:
1. 检查 `vercel.json` 配置
2. 确认 `/api/index.js` 存在
3. 检查 CORS 设置

---

### 问题 2: "Supabase credentials not found"

**原因**: 环境变量未设置

**解决方法**:
1. 在 Vercel 中设置环境变量
2. 重新部署

---

### 问题 3: "Error creating user" (PGRST116)

**原因**: 数据库表不存在

**解决方法**:
1. 在 Supabase 运行 SQL 脚本
2. 创建 `users` 表

---

### 问题 4: 登录成功但数据不同步

**原因**: Supabase 连接失败，使用空数据

**解决方法**:
1. 检查 Supabase 环境变量
2. 检查数据库表
3. 查看 Vercel 日志

---

## ✅ 验证跨设备同步

1. **设备 A**:
   - 登录用户名: `testuser`
   - 搜索单词并保存到 Notebook

2. **设备 B**:
   - 登录相同用户名: `testuser`
   - 应该能看到设备 A 的数据

3. **检查 Supabase**:
   - Table Editor → `users` 表
   - 找到 `user_id = 'testuser'`
   - 查看 `notebook` 和 `search_history` 字段

---

## 📞 需要帮助？

如果问题仍然存在，提供以下信息：

1. 浏览器控制台的错误信息
2. Vercel Function Logs 的错误信息
3. 网络请求的响应（F12 → Network 标签）

