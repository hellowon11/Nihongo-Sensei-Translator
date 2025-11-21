# 🚀 Vercel 部署详细教程

## 📋 前置准备

### 1. 确保代码已准备好

- [x] 所有功能测试通过
- [x] `.env` 文件在 `.gitignore` 中（已配置）
- [x] API Key 没有硬编码在代码中（已修复）
- [x] Vercel 配置文件已创建（`vercel.json`, `api/index.js`）

---

## 🎯 部署流程总览

```
1. 推送到 GitHub
   ↓
2. 在 Vercel 导入项目
   ↓
3. 配置构建设置
   ↓
4. 设置环境变量
   ↓
5. 部署完成！
```

---

## 步骤 1: 将代码推送到 GitHub

### 1.1 初始化 Git 仓库（如果还没有）

```bash
# 在项目根目录执行
git init
```

### 1.2 添加所有文件

```bash
git add .
```

### 1.3 提交代码

```bash
git commit -m "Ready for Vercel deployment"
```

### 1.4 在 GitHub 创建新仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - Repository name: `nihongo-sensei-translator`（或你喜欢的名字）
   - Description: `AI Japanese Learning App`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
3. 点击 "Create repository"

### 1.5 连接并推送代码

GitHub 会显示命令，执行：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 和 YOUR_REPO_NAME）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送代码
git branch -M main
git push -u origin main
```

**或者使用 SSH**（如果你配置了 SSH key）:
```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 步骤 2: 在 Vercel 部署

### 2.1 注册/登录 Vercel

1. 访问 https://vercel.com
2. 点击 **"Sign Up"** 或 **"Log In"**
3. 选择 **"Continue with GitHub"**（推荐，最简单）

### 2.2 导入项目

1. 登录后，点击 **"Add New..."** → **"Project"**
2. 在 **"Import Git Repository"** 部分，找到你的 `nihongo-sensei-translator` 仓库
3. 点击 **"Import"**

### 2.3 配置项目设置

在项目配置页面：

#### Framework Preset
- 选择 **"Other"** 或 **"Vite"**（Vercel 会自动检测）

#### Root Directory
- 保持默认（`.`）

#### Build and Output Settings

**Build Command:**
```
npm run build
```

**Output Directory:**
```
dist
```

**Install Command:**
```
npm install
```

### 2.4 配置环境变量

在 **"Environment Variables"** 部分，添加以下变量：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `VITE_GEMINI_API_KEY` | 你的 Gemini API Key | **必需** |
| `NODE_ENV` | `production` | 生产环境标识 |

**添加步骤：**
1. 点击 **"Add"** 或 **"Add Environment Variable"**
2. 输入变量名：`VITE_GEMINI_API_KEY`
3. 输入值：你的 Gemini API Key
4. 选择环境：**Production**, **Preview**, **Development**（全选）
5. 点击 **"Save"**
6. 重复添加 `NODE_ENV = production`

### 2.5 部署

1. 点击 **"Deploy"** 按钮
2. 等待构建完成（通常 1-3 分钟）

---

## 步骤 3: 部署后配置

### 3.1 获取部署 URL

部署完成后，Vercel 会提供：
- **Production URL**: `https://your-project.vercel.app`
- **Preview URL**: 每次 push 都会生成新的预览 URL

### 3.2 测试应用

1. 访问 Production URL
2. 测试功能：
   - [ ] 搜索功能正常
   - [ ] 图片生成正常
   - [ ] 用户登录正常
   - [ ] 数据保存正常

### 3.3 配置自定义域名（可选）

1. 在 Vercel 项目页面，点击 **"Settings"** → **"Domains"**
2. 输入你的域名（如 `nihongo-sensei.com`）
3. 按照提示配置 DNS 记录
4. 等待 DNS 生效（通常几分钟到几小时）

---

## 步骤 4: 验证部署

### 4.1 检查 API 端点

访问以下 URL 测试 API：

```
https://your-project.vercel.app/api/user
```

应该返回 JSON 响应或错误（这是正常的，因为需要 POST 请求）

### 4.2 检查前端

访问主 URL，应该看到应用界面。

### 4.3 检查日志

1. 在 Vercel 项目页面，点击 **"Deployments"**
2. 选择最新的部署
3. 点击 **"Functions"** 标签查看 serverless function 日志
4. 检查是否有错误

---

## 🔧 故障排除

### 问题 1: 构建失败

**可能原因：**
- 环境变量未设置
- 构建命令错误
- 依赖安装失败

**解决方法：**
1. 检查 **"Deployments"** → **"Build Logs"**
2. 确保环境变量已正确设置
3. 检查 `package.json` 中的构建脚本

### 问题 2: API 404 错误

**可能原因：**
- API 路由配置错误
- Serverless function 未正确导出

**解决方法：**
1. 检查 `vercel.json` 配置
2. 确保 `api/index.js` 存在
3. 检查 `server.js` 是否正确导出

### 问题 3: 环境变量未生效

**可能原因：**
- 变量名错误（必须是 `VITE_` 开头）
- 未选择正确的环境

**解决方法：**
1. 确保变量名是 `VITE_GEMINI_API_KEY`
2. 在环境变量设置中，选择所有环境（Production, Preview, Development）
3. 重新部署

### 问题 4: CORS 错误

**可能原因：**
- 前端和后端域名不同
- CORS 配置问题

**解决方法：**
1. 检查 `server.js` 中的 CORS 配置
2. 确保 `FRONTEND_URL` 环境变量设置正确（如果需要）

---

## 📝 更新部署

每次你推送代码到 GitHub，Vercel 会自动：

1. **检测到新的 commit**
2. **自动触发新的部署**
3. **生成预览 URL**（用于测试）
4. **合并到 main 分支后部署到生产环境**

### 手动触发部署

1. 在 Vercel 项目页面
2. 点击 **"Deployments"**
3. 点击 **"Redeploy"** → **"Redeploy"**

---

## 🔐 安全建议

1. **不要提交 API Key**
   - 确保 `.env` 在 `.gitignore` 中 ✅
   - 只在 Vercel 环境变量中设置

2. **使用环境变量**
   - 所有敏感信息都通过环境变量管理
   - 不要硬编码在代码中

3. **定期更新依赖**
   ```bash
   npm update
   ```

---

## 📊 监控和日志

### 查看实时日志

1. 在 Vercel 项目页面
2. 点击 **"Deployments"** → 选择部署
3. 点击 **"Functions"** → 选择 function
4. 查看实时日志

### 查看分析

1. 点击 **"Analytics"** 标签
2. 查看访问统计、性能指标等

---

## 🎉 完成！

部署成功后，你的应用就可以通过 Vercel 提供的 URL 访问了！

### 下一步

- [ ] 测试所有功能
- [ ] 配置自定义域名（可选）
- [ ] 设置监控和告警（可选）
- [ ] 分享给你的用户！

---

## 需要帮助？

如果遇到问题：
1. 查看 Vercel 的构建日志
2. 检查环境变量设置
3. 查看 [Vercel 文档](https://vercel.com/docs)
4. 检查项目的 GitHub Issues

