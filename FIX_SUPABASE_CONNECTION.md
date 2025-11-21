# 🔧 修复 Supabase 连接 - 完整指南

## 📋 问题总结

### 当前情况：
1. ✅ **本地开发**: 可以登录，但数据只存在 localStorage，**没有保存到 Supabase**
2. ❌ **Vercel 部署**: 登录失败，Supabase 没有连接

### 根本原因：
- **本地**: Supabase 环境变量可能没有设置，所以数据只存在 localStorage
- **Vercel**: Supabase 环境变量没有在 Vercel 中配置

---

## 🚀 解决方案

### 方案 A: 使用 Supabase（推荐）

如果你有 Supabase 账号，应该使用 Supabase 作为数据库。

#### 步骤 1: 在 Vercel 设置环境变量

1. **访问 Vercel Dashboard**
   - https://vercel.com/dashboard
   - 选择项目: `Nihongo-Sensei-Translator`

2. **进入 Settings → Environment Variables**

3. **添加环境变量**:

   **变量 1:**
   ```
   Key: SUPABASE_URL
   Value: https://hogpxvwutshsqwesxbpn.supabase.co
   Environment: ✅ Production ✅ Preview ✅ Development
   ```

   **变量 2:**
   ```
   Key: SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
   Environment: ✅ Production ✅ Preview ✅ Development
   ```

4. **重新部署**
   - Deployments → 最新部署 → "..." → "Redeploy"

#### 步骤 2: 本地开发设置

在项目根目录创建 `.env` 文件：

```env
# Supabase 配置
SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E

# Gemini API Key
VITE_GEMINI_API_KEY=你的_Gemini_API_Key
```

**重要**: `.env` 文件已经在 `.gitignore` 中，不会被提交到 Git。

#### 步骤 3: 重启本地服务器

```bash
# 停止当前服务器 (Ctrl+C)
# 重新启动
npm run dev:all
```

#### 步骤 4: 验证连接

**本地验证**:
1. 查看终端日志，应该看到：
   ```
   [Supabase] Initializing...
   [Supabase] Client created successfully
   ```

2. 尝试登录，查看日志：
   ```
   [Supabase] getOrCreate called for userId: test
   [Supabase] User test not found, creating new user...
   [Supabase] Successfully created user: test
   ```

3. 检查 Supabase Dashboard:
   - https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn
   - Table Editor → `users` 表
   - 应该看到新用户

**Vercel 验证**:
1. 查看 Vercel 函数日志
2. 应该看到 Supabase 连接成功的日志
3. 尝试登录，应该可以成功
4. 检查 Supabase Dashboard，应该看到用户数据

---

### 方案 B: 不使用 Supabase（仅使用 localStorage）

如果你不想使用 Supabase，可以修改代码，只使用 localStorage。

**注意**: 这样数据只存在本地浏览器，不会同步到云端。

---

## 🔍 关于本地后端服务器

### 问题：需要本地后端服务器吗？

**答案**：
- ✅ **本地开发**: 可以使用本地后端服务器（端口 3002）来测试
- ✅ **生产环境**: Vercel 使用 serverless 函数（`api/index.js`），不需要独立服务器

### 数据流：

**本地开发**:
```
前端 (localhost:3001) 
  → 后端服务器 (localhost:3002) 
    → Supabase (云端数据库)
```

**Vercel 部署**:
```
前端 (Vercel) 
  → Serverless 函数 (/api/*) 
    → Supabase (云端数据库)
```

---

## 📊 数据存储位置

### 当前架构：

1. **Supabase 数据库** (主要存储)
   - 用户数据
   - 笔记本数据
   - 搜索历史

2. **localStorage** (本地备份)
   - 用户ID (`nihongo-user-id`)
   - 用户名 (`nihongo-username`)
   - 搜索历史备份 (`nihongo-search-history`)

### 为什么本地可以登录但数据没保存？

因为 `server.js` 中的错误处理：
```javascript
// 即使 Supabase 失败，也返回用户数据
catch (supabaseError) {
  console.error('[API] Supabase error:', supabaseError);
  // 仍然返回用户数据，所以登录可以成功
}
res.json({ userId, username: userId });
```

这确保了即使 Supabase 失败，登录也能工作，但数据不会保存到数据库。

---

## ✅ 检查清单

### Vercel 设置：
- [ ] `SUPABASE_URL` 环境变量已设置
- [ ] `SUPABASE_ANON_KEY` 环境变量已设置
- [ ] 环境变量选择了所有环境（Production, Preview, Development）
- [ ] 项目已重新部署

### 本地设置：
- [ ] `.env` 文件已创建
- [ ] `.env` 文件包含 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY`
- [ ] 本地服务器已重启
- [ ] 终端日志显示 Supabase 连接成功

### 验证：
- [ ] 本地登录后，Supabase 数据库中有用户数据
- [ ] Vercel 部署版本可以正常登录
- [ ] Vercel 登录后，Supabase 数据库中有用户数据

---

## 🐛 常见问题

### 问题 1: "Supabase credentials not found"

**原因**: 环境变量没有设置

**解决**:
1. 检查 Vercel 环境变量是否正确设置
2. 检查本地 `.env` 文件是否存在
3. 确保变量名正确：`SUPABASE_URL`, `SUPABASE_ANON_KEY`

### 问题 2: "Failed to create user"

**原因**: Supabase 表结构不正确或 RLS 策略问题

**解决**:
1. 检查 Supabase 表结构（参考 `supabase-setup.sql`）
2. 检查 RLS 策略设置
3. 查看 Supabase 日志

### 问题 3: Vercel 登录失败

**原因**: 环境变量没有正确设置或没有重新部署

**解决**:
1. 确认环境变量已设置
2. 重新部署项目
3. 查看 Vercel 函数日志

---

## 📞 需要帮助？

如果问题仍然存在，请提供：
1. Vercel 函数日志（特别是 `[Supabase]` 相关的）
2. 本地终端日志
3. Supabase Dashboard 中的错误日志
4. 浏览器控制台的错误信息

