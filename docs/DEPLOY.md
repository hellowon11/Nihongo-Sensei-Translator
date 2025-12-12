# 部署指南 (Deployment Guide)

## 📋 部署前准备

### 1. 环境变量设置

创建 `.env` 文件（本地开发）或设置环境变量（生产环境）：

```env
VITE_GEMINI_API_KEY=你的_Gemini_API_Key
VITE_API_BASE_URL=https://你的域名/api  # 可选，生产环境会自动检测
PORT=3002  # 后端端口（可选）
NODE_ENV=production  # 生产环境
```

### 2. 构建项目

```bash
npm install
npm run build
```

构建完成后，会在 `dist` 目录生成前端文件。

---

## 🚀 部署选项

### 选项 1: Vercel (推荐 - 最简单)

**优点**: 免费、自动 HTTPS、全球 CDN、自动部署

1. **安装 Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **登录 Vercel**:
   ```bash
   vercel login
   ```

3. **部署**:
   ```bash
   vercel
   ```

4. **设置环境变量**:
   - 在 Vercel 项目设置中添加:
     - `VITE_GEMINI_API_KEY`: 你的 Gemini API Key
     - `NODE_ENV`: `production`

5. **配置构建命令**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

**注意**: Vercel 需要将后端 API 部署为 Serverless Functions。可能需要调整 `vercel.json` 配置。

---

### 选项 2: Railway (推荐 - 全栈部署)

**优点**: 支持 Node.js 全栈应用、数据库、简单易用

1. **访问**: https://railway.app
2. **使用 GitHub 登录**
3. **新建项目** → **Deploy from GitHub repo**
4. **选择你的仓库**
5. **设置环境变量**:
   - `VITE_GEMINI_API_KEY`: 你的 API Key
   - `NODE_ENV`: `production`
   - `PORT`: Railway 会自动设置
6. **部署**: Railway 会自动检测并部署

**优点**: Railway 会自动处理前后端，无需额外配置。

---

### 选项 3: Render

**优点**: 免费套餐、自动 HTTPS、简单

1. **访问**: https://render.com
2. **新建 Web Service**
3. **连接 GitHub 仓库**
4. **设置**:
   - Build Command: `npm install && npm run build`
   - Start Command: `node server.js`
   - Environment: `Node`
5. **添加环境变量**:
   - `VITE_GEMINI_API_KEY`
   - `NODE_ENV=production`
6. **部署**

---

### 选项 4: Netlify

**优点**: 免费、自动 HTTPS、CDN

1. **访问**: https://netlify.com
2. **连接 GitHub 仓库**
3. **设置构建**:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **添加环境变量**:
   - `VITE_GEMINI_API_KEY`
5. **注意**: Netlify 需要将后端部署为 Netlify Functions，可能需要额外配置。

---

### 选项 5: 自托管 (VPS/云服务器)

**适合**: 有自己的服务器

1. **上传代码到服务器**
2. **安装依赖**:
   ```bash
   npm install
   npm run build
   ```

3. **使用 PM2 运行**:
   ```bash
   npm install -g pm2
   pm2 start server.js --name nihongo-sensei
   pm2 save
   pm2 startup
   ```

4. **使用 Nginx 反向代理** (可选):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3002;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **设置 SSL** (使用 Let's Encrypt):
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## 🔧 部署后检查清单

- [ ] 环境变量已正确设置
- [ ] 前端可以正常访问
- [ ] API 端点可以正常访问 (`/api/user`)
- [ ] 搜索功能正常工作
- [ ] 图片生成功能正常
- [ ] 用户登录和数据保存功能正常
- [ ] HTTPS 已启用（生产环境）

---

## 🐛 常见问题

### 1. API Key 错误
- 检查环境变量是否正确设置
- 确保变量名是 `VITE_GEMINI_API_KEY`（Vite 需要 `VITE_` 前缀）

### 2. CORS 错误
- 检查 `server.js` 中的 CORS 配置
- 确保 `FRONTEND_URL` 环境变量设置正确

### 3. API 404 错误
- 检查后端服务器是否正常运行
- 检查 API 路由配置
- 确保 `/api/*` 路由正确配置

### 4. 图片不显示
- 检查 Pollinations AI 服务是否可访问
- 检查网络连接

---

## 📝 快速部署命令

### Railway
```bash
# 安装 Railway CLI
npm i -g @railway/cli

# 登录
railway login

# 初始化项目
railway init

# 部署
railway up
```

### Vercel
```bash
vercel --prod
```

---

## 🔐 安全建议

1. **不要提交 API Key 到 Git**
   - 确保 `.env` 在 `.gitignore` 中
   - 使用环境变量管理敏感信息

2. **使用 HTTPS**
   - 生产环境必须使用 HTTPS
   - 大多数平台自动提供

3. **限制 API 使用**
   - 在 Google Cloud Console 设置 API 配额
   - 监控 API 使用情况

---

## 📞 需要帮助？

如果遇到问题，检查：
1. 服务器日志
2. 浏览器控制台错误
3. 网络请求状态
4. 环境变量是否正确设置

