# 🔧 修复本地服务器登录问题

## 🔍 诊断步骤

### 步骤 1：检查浏览器控制台

1. 打开本地服务器：`http://localhost:3001` 或 `http://localhost:5173`
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）标签
4. 尝试登录
5. 查看控制台输出

#### 应该看到的信息：

**如果 Supabase 配置正确：**
```
[Supabase Client] Initializing...
[Supabase Client] URL: https://hogpxvwutshsqwesxbpn.supabase.co...
[Supabase Client] Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
[Supabase Client] Client created successfully
[Frontend] Attempting to login with username: ...
```

**如果 Supabase 配置错误：**
```
[Supabase Client] Initializing...
[Supabase Client] URL: NOT SET
[Supabase Client] Key: NOT SET
[Supabase Client] Credentials not found!
[Supabase Client] Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env file
```

**如果登录失败：**
```
[App] Login failed: ...
[Frontend] Login error: ...
```

---

### 步骤 2：检查 .env.local 文件

1. 确认 `.env.local` 文件在项目根目录（和 `package.json` 同一目录）
2. 确认文件内容包含：

```env
VITE_SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
VITE_GEMINI_API_KEY=AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
```

**重要**：
- 变量名必须以 `VITE_` 开头
- 值不要有多余的空格
- 每行一个变量

---

### 步骤 3：重启开发服务器

**⚠️ 重要**：修改 `.env.local` 后，必须重启开发服务器才能生效！

1. 在运行 `npm run dev` 的终端中，按 `Ctrl+C` 停止服务器
2. 重新运行：
   ```bash
   npm run dev
   ```
3. 等待服务器启动完成

---

### 步骤 4：清除浏览器缓存

1. 按 `Ctrl+Shift+Delete` 打开清除浏览数据
2. 选择清除缓存和 Cookie
3. 或者使用无痕模式（`Ctrl+Shift+N`）测试

---

## 🛠️ 常见问题和解决方案

### 问题 1：控制台显示 "Credentials not found"

**原因**：`.env.local` 文件不存在或环境变量未正确设置

**解决**：
1. 检查 `.env.local` 文件是否存在
2. 确认文件内容正确
3. 确认变量名是 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`（注意 `VITE_` 前缀）
4. 重启开发服务器

---

### 问题 2：控制台显示 "Supabase client not initialized"

**原因**：Supabase 客户端初始化失败

**解决**：
1. 检查 Supabase URL 和 Key 是否正确
2. 检查网络连接
3. 查看控制台的详细错误信息

---

### 问题 3：登录时显示 "Failed to login"

**原因**：可能是网络问题、Supabase 连接问题或数据库问题

**解决**：
1. 查看浏览器控制台的详细错误信息
2. 检查网络连接
3. 确认 Supabase 数据库表已正确设置
4. 检查 Supabase 项目的 API 设置

---

### 问题 4：环境变量已设置但未生效

**原因**：开发服务器未重启，或 Vite 缓存问题

**解决**：
1. 停止开发服务器（`Ctrl+C`）
2. 删除 `node_modules/.vite` 目录（如果存在）
3. 重新运行 `npm run dev`

---

## 📋 快速修复检查清单

- [ ] `.env.local` 文件存在
- [ ] `.env.local` 包含 `VITE_SUPABASE_URL`
- [ ] `.env.local` 包含 `VITE_SUPABASE_ANON_KEY`
- [ ] 变量值正确（没有多余空格）
- [ ] 已重启开发服务器
- [ ] 浏览器控制台显示 Supabase 客户端已初始化
- [ ] 网络连接正常
- [ ] 已清除浏览器缓存（如果需要）

---

## 🆘 如果还是不行

请提供以下信息：

1. **浏览器控制台的完整输出**（截图或复制文本）
2. **`.env.local` 文件内容**（隐藏实际 Key 值）
3. **错误信息**（如果有）
4. **网络标签**中的请求详情（如果有）

这样我可以更准确地诊断问题。

