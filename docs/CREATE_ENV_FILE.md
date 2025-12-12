# 📝 创建 .env 文件 - 快速指南

## 🚨 重要：.env 文件不存在！

`.env` 文件被 `.gitignore` 保护，无法自动创建。请手动创建。

---

## 🚀 快速创建步骤

### 方法 1: 使用命令行（推荐）

在项目根目录运行：

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

**或者手动创建：**

1. 在项目根目录创建新文件，命名为 `.env`（注意：文件名就是 `.env`，没有其他名字）

2. 复制以下内容到 `.env` 文件：

```env
# Supabase 配置（前端直接连接）
# 注意：必须使用 VITE_ 前缀，这样 Vite 才能在前端访问这些变量
VITE_SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E

# Gemini API Key (如果有的话)
# VITE_GEMINI_API_KEY=你的_Gemini_API_Key
```

3. 保存文件

---

## ✅ 验证 .env 文件

运行以下命令检查：

**Windows PowerShell:**
```powershell
if (Test-Path .env) { Get-Content .env } else { Write-Output ".env file does not exist" }
```

应该看到 Supabase 配置。

---

## 🔄 重启开发服务器

创建 `.env` 文件后，**必须重启开发服务器**：

```bash
# 停止当前服务器 (Ctrl+C)
# 重新启动
npm run dev
```

---

## 🎯 验证连接

1. 打开浏览器: `http://localhost:3001`
2. 打开开发者工具 (F12)，查看控制台
3. 应该看到：
   ```
   [Supabase Client] Initializing...
   [Supabase Client] URL: https://hogpxvwutshsqwesxbpn.supabase.co...
   [Supabase Client] Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   [Supabase Client] Client created successfully
   ```

4. 尝试登录，应该可以成功！

---

## 🌐 Vercel 部署

别忘了在 Vercel 中也设置环境变量：

1. 访问 Vercel Dashboard
2. Settings → Environment Variables
3. 添加：
   - `VITE_SUPABASE_URL` = `https://hogpxvwutshsqwesxbpn.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
4. 重新部署

---

## ❓ 如果还是不行

1. 确认 `.env` 文件在项目根目录（和 `package.json` 同一目录）
2. 确认文件名是 `.env`（不是 `.env.txt` 或其他）
3. 确认内容没有多余的空格
4. 确认已重启开发服务器
5. 查看浏览器控制台的错误信息

