# 🚀 快速开始指南

## ✅ 当前状态

- ✅ 代码已是最新（无需 push）
- ✅ `.env` 文件不会被提交到 Git（这是正确的，保护敏感信息）
- ⚠️ 需要确认 `.env` 文件已创建

---

## 📝 检查清单

### 1. 确认 .env 文件已创建

在项目根目录检查是否有 `.env` 文件：

**Windows PowerShell:**
```powershell
Test-Path .env
```

如果返回 `False`，需要创建 `.env` 文件（参考 `CREATE_ENV_FILE.md`）

### 2. .env 文件内容

确保 `.env` 文件包含：

```env
VITE_SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
```

### 3. 重启开发服务器

```bash
# 停止服务器 (Ctrl+C)
npm run dev
```

### 4. 测试连接

1. 打开浏览器: `http://localhost:3001`
2. 打开开发者工具 (F12)
3. 查看控制台，应该看到：
   ```
   [Supabase Client] Client created successfully
   ```
4. 尝试登录

---

## 🌐 Vercel 部署设置

### 重要：必须在 Vercel 中设置环境变量！

1. **访问 Vercel Dashboard**
   - https://vercel.com/dashboard
   - 选择项目

2. **Settings → Environment Variables**

3. **添加环境变量**：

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

## ⚠️ 重要提示

1. **`.env` 文件不会被提交到 Git** - 这是正确的行为，保护敏感信息
2. **本地和 Vercel 都需要设置环境变量** - 本地用 `.env` 文件，Vercel 用 Dashboard 设置
3. **使用 `VITE_` 前缀** - 前端环境变量必须使用 `VITE_` 前缀
4. **重启服务器** - 修改 `.env` 后必须重启开发服务器

---

## 🎯 下一步

1. ✅ 确认 `.env` 文件已创建
2. ✅ 重启开发服务器
3. ✅ 测试本地登录
4. ✅ 在 Vercel 中设置环境变量
5. ✅ 重新部署 Vercel 项目
6. ✅ 测试 Vercel 部署版本登录

---

## ❓ 如果还有问题

查看以下文档：
- `CREATE_ENV_FILE.md` - 如何创建 .env 文件
- `ENV_SETUP_GUIDE.md` - 环境变量设置指南
- `SUPABASE_ONLY_SETUP.md` - Supabase 完整设置指南
