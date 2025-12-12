# 🚀 部署到 Vercel - 完整指南

## 📋 部署前准备清单

- [x] 项目代码已准备好
- [x] `.gitignore` 已配置（环境变量不会被提交）
- [x] `vercel.json` 配置文件已存在
- [x] API 路由已配置（`api/index.js`）

---

## 🎯 部署步骤

### 步骤 1: 将代码推送到 GitHub（如果还没有）

#### 1.1 检查 Git 状态
```bash
git status
```

#### 1.2 如果还没有初始化 Git
```bash
git init
git add .
git commit -m "准备部署到 Vercel"
```

#### 1.3 在 GitHub 创建仓库并推送
1. 访问 https://github.com/new
2. 创建新仓库（不要勾选 README）
3. 执行以下命令（替换 YOUR_USERNAME 和 REPO_NAME）：
```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

---

### 步骤 2: 在 Vercel 部署

#### 2.1 登录 Vercel
1. 访问 https://vercel.com
2. 点击 **"Sign Up"** 或 **"Log In"**
3. 选择 **"Continue with GitHub"**（推荐）

#### 2.2 导入项目
1. 登录后，点击 **"Add New..."** → **"Project"**
2. 在 **"Import Git Repository"** 中找到你的仓库
3. 点击 **"Import"**

#### 2.3 配置项目设置

在项目配置页面：

**Framework Preset:**
- 选择 **"Other"** 或 **"Vite"**（Vercel 会自动检测）

**Root Directory:**
- 保持默认（`.`）

**Build and Output Settings:**
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

#### 2.4 ⚠️ 重要：配置环境变量

在 **"Environment Variables"** 部分，添加以下 **3 个环境变量**：

##### 变量 1: VITE_GEMINI_API_KEY
```
Key: VITE_GEMINI_API_KEY
Value: AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
Environment: ✅ Production ✅ Preview ✅ Development
```

##### 变量 2: VITE_SUPABASE_URL
```
Key: VITE_SUPABASE_URL
Value: https://hogpxvwutshsqwesxbpn.supabase.co
Environment: ✅ Production ✅ Preview ✅ Development
```

##### 变量 3: VITE_SUPABASE_ANON_KEY
```
Key: VITE_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
Environment: ✅ Production ✅ Preview ✅ Development
```

**添加步骤：**
1. 点击 **"Add"** 或 **"Add Environment Variable"**
2. 输入变量名和值
3. **重要：勾选所有环境**（Production, Preview, Development）
4. 点击 **"Save"**
5. 重复添加其他 2 个变量

#### 2.5 开始部署
1. 点击 **"Deploy"** 按钮
2. 等待构建完成（通常 1-3 分钟）
3. 部署完成后，你会获得一个 URL：`https://your-project.vercel.app`

---

### 步骤 3: 验证部署

#### 3.1 测试应用功能
访问你的 Vercel URL，测试：
- [ ] 页面正常加载
- [ ] 搜索功能正常
- [ ] 用户登录功能正常
- [ ] 数据保存功能正常

#### 3.2 检查环境变量
1. 打开浏览器开发者工具（F12）
2. 在 Console 中输入：
```javascript
console.log('Gemini API Key:', import.meta.env.VITE_GEMINI_API_KEY ? '✅ SET' : '❌ NOT SET');
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL ? '✅ SET' : '❌ NOT SET');
console.log('Supabase Key:', import.meta.env.VITE_SUPABASE_ANON_KEY ? '✅ SET' : '❌ NOT SET');
```
3. 如果都显示 "✅ SET"，说明配置正确

#### 3.3 检查 API 端点
访问：`https://your-project.vercel.app/api/user`
应该返回 JSON 响应（可能需要 POST 请求）

---

## 🔄 更新部署

### 自动部署
每次你推送代码到 GitHub 的 `main` 分支，Vercel 会：
1. 自动检测新的 commit
2. 自动触发新的部署
3. 生成预览 URL（用于测试）

### 手动重新部署
1. 在 Vercel 项目页面
2. 点击 **"Deployments"**
3. 选择最新部署
4. 点击 **"..."** → **"Redeploy"**

### 更新环境变量后
如果修改了环境变量，必须：
1. 在 Vercel Dashboard 更新环境变量
2. 重新部署项目（Redeploy）

---

## 🐛 常见问题排查

### 问题 1: 构建失败
**解决方法：**
1. 在 Vercel Dashboard → **"Deployments"** → 查看 **"Build Logs"**
2. 检查错误信息
3. 确保环境变量已正确设置
4. 检查 `package.json` 中的构建脚本

### 问题 2: API 404 错误
**解决方法：**
1. 确保 `api/index.js` 文件存在
2. 检查 `vercel.json` 配置
3. 确保 `server.js` 正确导出

### 问题 3: 环境变量未生效
**解决方法：**
1. 确保变量名是 `VITE_` 开头（如 `VITE_GEMINI_API_KEY`）
2. 在环境变量设置中，**勾选所有环境**（Production, Preview, Development）
3. **重新部署**项目

### 问题 4: 功能不工作
**解决方法：**
1. 打开浏览器开发者工具（F12）
2. 查看 Console 中的错误信息
3. 检查 Network 标签中的请求是否成功
4. 在 Vercel Dashboard 查看 Function Logs

---

## 📝 重要提示

1. **不要提交 API Key**
   - ✅ `.env` 文件已在 `.gitignore` 中
   - ✅ 只在 Vercel 环境变量中设置

2. **环境变量命名**
   - 前端使用的变量必须以 `VITE_` 开头
   - 这样 Vite 才能在前端访问

3. **重新部署**
   - 更新环境变量后必须重新部署
   - 代码更新会自动触发部署

---

## ✅ 部署完成检查清单

- [ ] 代码已推送到 GitHub
- [ ] 项目已导入到 Vercel
- [ ] 3 个环境变量已设置（VITE_GEMINI_API_KEY, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY）
- [ ] 所有环境变量都勾选了所有环境
- [ ] 部署成功完成
- [ ] 应用功能测试通过
- [ ] 环境变量验证通过

---

## 🎉 完成！

部署成功后，你的应用就可以通过 Vercel 提供的 URL 访问了！

**下一步：**
- 测试所有功能
- 配置自定义域名（可选）
- 分享给你的用户！

---

## 📞 需要帮助？

如果遇到问题：
1. 查看 Vercel Dashboard 的构建日志
2. 检查环境变量设置
3. 查看浏览器控制台的错误信息
4. 参考 [Vercel 官方文档](https://vercel.com/docs)

