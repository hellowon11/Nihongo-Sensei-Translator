# 🔧 环境变量设置指南

## ✅ 本地开发 - .env 文件已创建

我已经为你创建了 `.env` 文件，包含 Supabase 配置。

### 重要提示：
- ✅ `.env` 文件已经在 `.gitignore` 中，不会被提交到 Git
- ✅ 使用 `VITE_` 前缀，这样 Vite 才能在前端访问这些变量
- ✅ 重启开发服务器后生效

---

## 🚀 现在需要做的

### 步骤 1: 重启开发服务器

```bash
# 停止当前服务器 (Ctrl+C)
# 重新启动
npm run dev
```

### 步骤 2: 验证连接

1. 打开浏览器: `http://localhost:3001`
2. 打开开发者工具 (F12)，查看控制台
3. 应该看到：
   ```
   [Supabase Client] Initializing...
   [Supabase Client] URL: https://hogpxvwutshsqwesxbpn.supabase.co...
   [Supabase Client] Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   [Supabase Client] Client created successfully
   ```

4. 尝试登录，应该可以成功

5. 检查 Supabase Dashboard:
   - https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn
   - Table Editor → `users` 表
   - 应该看到新用户

---

## 🌐 Vercel 部署 - 设置环境变量

### 步骤 1: 访问 Vercel Dashboard

1. 打开: https://vercel.com/dashboard
2. 选择项目: `Nihongo-Sensei-Translator`

### 步骤 2: 进入环境变量设置

1. 点击顶部菜单的 **"Settings"** 标签
2. 在左侧菜单点击 **"Environment Variables"**

### 步骤 3: 添加第一个环境变量

1. 在 "Key" 输入框填写：
   ```
   VITE_SUPABASE_URL
   ```

2. 在 "Value" 输入框填写：
   ```
   https://hogpxvwutshsqwesxbpn.supabase.co
   ```

3. 在 "Environment" 部分，**全选**：
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. 点击 **"Add"** 按钮

### 步骤 4: 添加第二个环境变量

1. 在 "Key" 输入框填写：
   ```
   VITE_SUPABASE_ANON_KEY
   ```

2. 在 "Value" 输入框填写：
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
   ```

3. 在 "Environment" 部分，**全选**：
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. 点击 **"Add"** 按钮

### 步骤 5: 重新部署（重要！）

环境变量添加后，**必须重新部署**才能生效：

1. 点击顶部菜单的 **"Deployments"** 标签
2. 找到最新的部署（最上面的那个）
3. 点击右侧的 **"..."** 菜单（三个点）
4. 选择 **"Redeploy"**
5. 在弹出窗口中点击 **"Redeploy"** 确认
6. 等待部署完成（1-3 分钟）

---

## ✅ 验证清单

### 本地开发：
- [x] `.env` 文件已创建
- [x] `.env` 文件包含 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
- [ ] 前端服务器已重启
- [ ] 浏览器控制台显示 Supabase 连接成功
- [ ] 登录后 Supabase 数据库中有用户数据

### Vercel 部署：
- [ ] `VITE_SUPABASE_URL` 环境变量已设置
- [ ] `VITE_SUPABASE_ANON_KEY` 环境变量已设置
- [ ] 环境变量选择了所有环境（Production, Preview, Development）
- [ ] 项目已重新部署
- [ ] Vercel 部署版本可以正常登录
- [ ] 登录后 Supabase 数据库中有用户数据

---

## 🐛 如果还是不行

### 检查 1: 环境变量名称

确保使用 `VITE_` 前缀：
- ✅ `VITE_SUPABASE_URL`
- ✅ `VITE_SUPABASE_ANON_KEY`
- ❌ `SUPABASE_URL` (没有 VITE_ 前缀，前端无法访问)

### 检查 2: 重启服务器

修改 `.env` 文件后，必须重启开发服务器：
```bash
# 停止服务器 (Ctrl+C)
npm run dev
```

### 检查 3: 浏览器控制台

打开浏览器开发者工具 (F12)，查看控制台：
- 如果看到 `[Supabase Client] Credentials not found!` → 环境变量没有设置
- 如果看到 `[Supabase Client] Client created successfully` → 连接成功

### 检查 4: Vercel 环境变量

1. 确认变量名完全正确：`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
2. 确认值没有多余的空格
3. 确认选择了所有环境
4. 确认已重新部署

---

## 📝 环境变量总结

| 变量名 | 值 | 用途 |
|--------|-----|------|
| `VITE_SUPABASE_URL` | `https://hogpxvwutshsqwesxbpn.supabase.co` | Supabase 项目 URL |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | Supabase 匿名密钥 |

---

## 🎉 完成！

设置完成后，你的应用应该可以：
- ✅ 本地开发时连接到 Supabase
- ✅ Vercel 部署时连接到 Supabase
- ✅ 登录后数据保存到 Supabase 数据库

