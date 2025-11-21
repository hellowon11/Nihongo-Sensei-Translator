# 🎯 仅使用 Supabase 作为后端 - 设置指南

## 📋 架构改变

### 之前：
```
前端 → Express 服务器 (localhost:3002) → Supabase
```

### 现在：
```
前端 → Supabase (直接连接)
```

**优势**：
- ✅ 不需要本地后端服务器
- ✅ 不需要 Vercel serverless 函数
- ✅ 更简单、更快速
- ✅ 直接连接到 Supabase

---

## 🚀 设置步骤

### 步骤 1: 设置环境变量

#### 本地开发 (.env 文件)

在项目根目录创建 `.env` 文件：

```env
# Supabase 配置（前端直接连接）
VITE_SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E

# Gemini API Key
VITE_GEMINI_API_KEY=你的_Gemini_API_Key
```

**重要**: 使用 `VITE_` 前缀，这样 Vite 才能在前端访问这些变量。

#### Vercel 部署

1. 访问 Vercel Dashboard
   - https://vercel.com/dashboard
   - 选择项目: `Nihongo-Sensei-Translator`

2. 进入 Settings → Environment Variables

3. 添加环境变量：

   **变量 1:**
   ```
   Key: VITE_SUPABASE_URL
   Value: https://hogpxvwutshsqwesxbpn.supabase.co
   Environment: ✅ Production ✅ Preview ✅ Development
   ```

   **变量 2:**
   ```
   Key: VITE_SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
   Environment: ✅ Production ✅ Preview ✅ Development
   ```

4. **重新部署**
   - Deployments → 最新部署 → "..." → "Redeploy"

---

### 步骤 2: 验证 Supabase 表结构

确保 Supabase 数据库中有 `users` 表：

1. 访问 Supabase Dashboard
   - https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn

2. 进入 Table Editor → `users` 表

3. 如果表不存在，运行 `supabase-setup.sql` 中的 SQL 脚本

---

### 步骤 3: 测试本地开发

1. **启动前端服务器**（不需要后端服务器）：
   ```bash
   npm run dev
   ```

2. **打开浏览器**: `http://localhost:3001`

3. **打开开发者工具** (F12)，查看控制台

4. **应该看到**：
   ```
   [Supabase Client] Initializing...
   [Supabase Client] Client created successfully
   ```

5. **尝试登录**，应该可以成功

6. **检查 Supabase Dashboard**，应该看到新用户

---

### 步骤 4: 测试 Vercel 部署

1. **推送代码到 GitHub**（如果还没有）

2. **Vercel 会自动部署**

3. **访问 Vercel URL**

4. **打开开发者工具** (F12)，查看控制台

5. **应该看到 Supabase 连接成功的日志**

6. **尝试登录**，应该可以成功

---

## ✅ 验证清单

### 本地开发：
- [ ] `.env` 文件已创建
- [ ] `.env` 文件包含 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
- [ ] 前端服务器启动后显示 Supabase 连接成功
- [ ] 登录后 Supabase 数据库中有用户数据

### Vercel 部署：
- [ ] `VITE_SUPABASE_URL` 环境变量已设置
- [ ] `VITE_SUPABASE_ANON_KEY` 环境变量已设置
- [ ] 项目已重新部署
- [ ] Vercel 部署版本可以正常登录
- [ ] 登录后 Supabase 数据库中有用户数据

---

## 🗑️ 不再需要的文件

以下文件现在不再需要（但可以保留作为备份）：

- `server.js` - Express 服务器（不再使用）
- `api/index.js` - Vercel serverless 函数（不再使用）
- `services/supabaseService.js` - 后端 Supabase 服务（不再使用）

**注意**: 这些文件可以保留，但不会被使用。

---

## 🔍 故障排除

### 问题 1: "Supabase client not initialized"

**原因**: 环境变量没有设置或没有 `VITE_` 前缀

**解决**:
1. 检查 `.env` 文件是否存在
2. 确保变量名是 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
3. 重启开发服务器

### 问题 2: "Failed to create user"

**原因**: Supabase 表结构不正确或 RLS 策略问题

**解决**:
1. 检查 Supabase 表结构
2. 检查 RLS 策略设置
3. 查看 Supabase 日志

### 问题 3: Vercel 登录失败

**原因**: 环境变量没有正确设置或没有重新部署

**解决**:
1. 确认环境变量已设置（使用 `VITE_` 前缀）
2. 重新部署项目
3. 查看浏览器控制台日志

---

## 📝 重要提示

1. **使用 `VITE_` 前缀**: 前端环境变量必须使用 `VITE_` 前缀才能在浏览器中访问
2. **不需要后端服务器**: 现在可以直接运行 `npm run dev`，不需要 `npm run dev:server`
3. **不需要 Vercel 函数**: 可以删除 `api/` 目录和 `vercel.json` 中的函数配置（可选）

---

## 🎉 完成！

现在你的应用完全使用 Supabase 作为后端，不需要任何中间服务器！

