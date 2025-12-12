# 🔧 修复 Supabase 连接问题

## 📋 问题分析

### 当前情况：
1. ✅ **本地开发**: 可以登录，但数据存储在 localStorage，**没有保存到 Supabase**
2. ❌ **Vercel 部署**: 登录失败，Supabase 没有连接

### 原因：
- 本地开发时，即使 Supabase 失败，服务器也会返回用户数据（所以可以登录）
- Vercel 部署时，Supabase 环境变量可能没有正确设置

---

## 🚀 解决方案

### 步骤 1: 在 Vercel 中设置 Supabase 环境变量

1. **访问 Vercel Dashboard**
   - 打开: https://vercel.com/dashboard
   - 选择你的项目: `Nihongo-Sensei-Translator`

2. **进入 Settings → Environment Variables**

3. **添加以下环境变量**:

   **变量 1: SUPABASE_URL**
   ```
   Key: SUPABASE_URL
   Value: https://hogpxvwutshsqwesxbpn.supabase.co
   Environment: Production, Preview, Development (全选)
   ```

   **变量 2: SUPABASE_ANON_KEY**
   ```
   Key: SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
   Environment: Production, Preview, Development (全选)
   ```

4. **保存并重新部署**
   - 点击 "Save"
   - 重新部署项目（或等待自动部署）

---

## 🔍 验证 Supabase 连接

### 方法 1: 检查 Vercel 日志

1. 在 Vercel Dashboard → Deployments
2. 点击最新的部署
3. 查看 "Functions" 标签
4. 点击 `/api/index.js` 函数
5. 查看日志，应该看到：
   ```
   [Supabase] Initializing...
   [Supabase] URL: https://hogpxvwutshsqwesxbpn.supabase.co
   [Supabase] Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   [Supabase] Client created successfully
   ```

### 方法 2: 检查 Supabase 数据库

1. 访问 Supabase Dashboard
   - https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn

2. 进入 Table Editor → `users` 表

3. 尝试登录后，应该看到新用户数据

---

## 🏠 本地开发设置

### 创建 `.env` 文件（如果还没有）

在项目根目录创建 `.env` 文件：

```env
# Supabase 配置
SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E

# Gemini API Key
VITE_GEMINI_API_KEY=你的_Gemini_API_Key
```

### 重启本地服务器

```bash
# 停止当前服务器 (Ctrl+C)
# 重新启动
npm run dev:all
```

### 验证本地 Supabase 连接

1. 启动服务器后，查看终端日志
2. 应该看到：
   ```
   [Supabase] Initializing...
   [Supabase] Client created successfully
   ```

3. 尝试登录，查看后端日志：
   ```
   [Supabase] getOrCreate called for userId: test
   [Supabase] User test not found, creating new user...
   [Supabase] Successfully created user: test
   ```

4. 检查 Supabase Dashboard，应该看到新用户

---

## 🎯 重要说明

### 关于本地后端服务器

**是的，如果你使用 Supabase，理论上不需要本地后端服务器！**

但是：
- ✅ **本地开发**: 可以使用本地后端服务器（端口 3002）来测试
- ✅ **生产环境**: Vercel 使用 serverless 函数（`api/index.js`），不需要独立服务器

### 数据存储位置

- **Supabase**: 云端数据库（所有用户数据）
- **localStorage**: 本地备份（用户ID、用户名、搜索历史备份）

### 为什么本地可以登录但数据没保存？

因为 `server.js` 中的错误处理：
```javascript
// 即使 Supabase 失败，也返回用户数据
catch (supabaseError) {
  console.error('[API] Supabase error (non-fatal):', supabaseError);
  // Continue anyway - return user data even if Supabase failed
}
res.json({ userId, username: userId }); // 总是返回成功
```

这确保了即使 Supabase 失败，登录也能工作，但数据不会保存到数据库。

---

## ✅ 检查清单

- [ ] Vercel 环境变量已设置（`SUPABASE_URL`, `SUPABASE_ANON_KEY`）
- [ ] Vercel 项目已重新部署
- [ ] Vercel 日志显示 Supabase 连接成功
- [ ] 本地 `.env` 文件已创建
- [ ] 本地服务器重启后显示 Supabase 连接成功
- [ ] 登录后 Supabase 数据库中有用户数据
- [ ] Vercel 部署版本可以正常登录

---

## 🐛 如果还是不行

### 检查 1: Vercel 环境变量

1. 确保变量名完全正确：`SUPABASE_URL`, `SUPABASE_ANON_KEY`
2. 确保值没有多余的空格
3. 确保选择了所有环境（Production, Preview, Development）

### 检查 2: Supabase 表结构

1. 访问 Supabase Dashboard
2. 进入 Table Editor → `users` 表
3. 确保表结构正确（参考 `supabase-setup.sql`）

### 检查 3: Supabase RLS (Row Level Security)

1. 进入 Supabase Dashboard → Authentication → Policies
2. 确保 `users` 表有正确的策略
3. 或者暂时禁用 RLS 来测试

### 检查 4: Vercel 函数日志

1. 查看 Vercel 函数日志
2. 查找 `[Supabase]` 相关的错误
3. 根据错误信息修复问题

---

## 📞 需要帮助？

如果问题仍然存在，请提供：
1. Vercel 函数日志（特别是 `[Supabase]` 相关的）
2. Supabase Dashboard 中的错误日志
3. 浏览器控制台的错误信息

