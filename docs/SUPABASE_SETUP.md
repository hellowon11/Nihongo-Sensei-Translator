# 🗄️ Supabase 设置指南

## 📋 步骤 1: 创建 Supabase 项目

1. **访问 Supabase**
   - 打开: https://supabase.com
   - 点击 "Start your project" 或 "Sign in"

2. **创建新项目**
   - 点击 "New Project"
   - 填写项目信息:
     - **Name**: `nihongo-sensei-translator` (或你喜欢的名字)
     - **Database Password**: 设置一个强密码（保存好！）
     - **Region**: 选择离你最近的区域
   - 点击 "Create new project"
   - 等待项目创建完成（约 2 分钟）

---

## 📋 步骤 2: 获取 API 凭证

1. **进入项目设置**
   - 在项目 Dashboard，点击左侧菜单的 **"Settings"** (⚙️)
   - 点击 **"API"**

2. **复制凭证**
   - **Project URL**: 复制这个 URL（例如：`https://xxxxx.supabase.co`）
   - **anon public key**: 复制这个 key（以 `eyJ...` 开头）

---

## 📋 步骤 3: 创建数据库表

1. **打开 SQL Editor**
   - 在左侧菜单点击 **"SQL Editor"**
   - 点击 **"New query"**

2. **运行 SQL 脚本**
   - 打开项目中的 `supabase-setup.sql` 文件
   - 复制所有内容
   - 粘贴到 Supabase SQL Editor
   - 点击 **"Run"** 或按 `Ctrl+Enter`

3. **验证表已创建**
   - 在左侧菜单点击 **"Table Editor"**
   - 应该能看到 `users` 表

---

## 📋 步骤 4: 在 Vercel 设置环境变量

1. **登录 Vercel**
   - 访问: https://vercel.com
   - 进入你的项目

2. **添加环境变量**
   - 点击 **"Settings"** → **"Environment Variables"**
   - 添加以下变量:

   **变量 1:**
   ```
   Key: SUPABASE_URL
   Value: [你的 Project URL]
   环境: ✅ Production  ✅ Preview  ✅ Development
   ```

   **变量 2:**
   ```
   Key: SUPABASE_ANON_KEY
   Value: [你的 anon public key]
   环境: ✅ Production  ✅ Preview  ✅ Development
   ```

3. **重新部署**
   - 点击 **"Deployments"**
   - 选择最新部署
   - 点击 **"..."** → **"Redeploy"**

---

## 📋 步骤 5: 本地开发设置（可选）

如果你想在本地测试，在 `.env.local` 文件中添加：

```env
VITE_SUPABASE_URL=你的_Project_URL
VITE_SUPABASE_ANON_KEY=你的_anon_key
```

---

## ✅ 验证设置

1. **测试登录**
   - 访问你的 Vercel URL
   - 尝试登录
   - 应该可以成功登录

2. **测试数据保存**
   - 搜索一个单词
   - 保存到 Notebook
   - 刷新页面，数据应该还在

---

## 🔍 故障排除

### 问题: 登录失败

**检查**:
- Supabase URL 和 Key 是否正确
- 环境变量是否已设置
- 是否已重新部署

### 问题: 数据没有保存

**检查**:
- 数据库表是否已创建
- RLS (Row Level Security) 策略是否正确
- 查看 Supabase Dashboard → Logs 查看错误

### 问题: 环境变量不生效

**解决方法**:
- 确认变量名正确（`SUPABASE_URL`, `SUPABASE_ANON_KEY`）
- 确认已选择所有环境
- 重新部署应用

---

## 📝 重要提示

1. **安全性**
   - `anon key` 是公开的，但 RLS 策略会保护数据
   - 在生产环境中，考虑添加用户认证

2. **免费额度**
   - Supabase 免费层有 500MB 数据库空间
   - 足够个人使用

3. **备份**
   - Supabase 会自动备份数据
   - 可以在 Dashboard 中查看备份

---

## 🆘 需要帮助？

如果遇到问题：
1. 查看 Supabase Dashboard → Logs
2. 检查 Vercel 部署日志
3. 查看 Supabase 文档: https://supabase.com/docs

