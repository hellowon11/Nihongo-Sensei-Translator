# 🚀 快速部署指南

## 最简单的方式：Railway (5分钟部署)

### 步骤 1: 准备 GitHub 仓库

1. 将代码推送到 GitHub
2. 确保 `.env` 文件在 `.gitignore` 中（已配置）

### 步骤 2: 部署到 Railway

1. **访问**: https://railway.app
2. **登录**: 使用 GitHub 账号登录
3. **新建项目**: 点击 "New Project"
4. **选择**: "Deploy from GitHub repo"
5. **选择仓库**: 选择你的 `nihongo-sensei-translator` 仓库
6. **等待**: Railway 会自动检测并开始部署

### 步骤 3: 配置环境变量

在 Railway 项目设置中，添加环境变量：

1. 点击项目 → **Variables** 标签
2. 添加以下变量：

```
VITE_GEMINI_API_KEY = 你的_Gemini_API_Key
NODE_ENV = production
```

3. 点击 **Deploy** 或等待自动重新部署

### 步骤 4: 获取访问链接

1. 部署完成后，Railway 会提供一个 URL
2. 点击 **Settings** → **Generate Domain** 获取自定义域名
3. 访问你的应用！

---

## 其他部署选项

### Vercel (前端优先)

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

**注意**: Vercel 需要将后端部署为 Serverless Functions，可能需要额外配置。

### Render

1. 访问 https://render.com
2. 新建 **Web Service**
3. 连接 GitHub 仓库
4. 设置:
   - Build Command: `npm install && npm run build`
   - Start Command: `node server.js`
5. 添加环境变量并部署

---

## 本地测试生产构建

在部署前，先本地测试：

```bash
# 1. 构建前端
npm run build

# 2. 设置环境变量
# Windows PowerShell:
$env:NODE_ENV="production"
$env:VITE_GEMINI_API_KEY="your_key_here"

# Windows CMD:
set NODE_ENV=production
set VITE_GEMINI_API_KEY=your_key_here

# Mac/Linux:
export NODE_ENV=production
export VITE_GEMINI_API_KEY=your_key_here

# 3. 启动生产服务器
node server.js
```

访问 http://localhost:3002 测试

---

## 部署后检查

- [ ] 网站可以访问
- [ ] 搜索功能正常
- [ ] 图片可以生成
- [ ] 用户登录正常
- [ ] 数据可以保存

---

## 需要帮助？

查看详细文档：
- [DEPLOY.md](DEPLOY.md) - 完整部署指南
- [DEPLOY_CHECKLIST.md](DEPLOY_CHECKLIST.md) - 部署检查清单

