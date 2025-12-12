# 部署前检查清单 ✅

## 1. 环境变量设置

- [ ] 创建 `.env` 文件（本地）或设置环境变量（生产环境）
- [ ] 设置 `VITE_GEMINI_API_KEY`（你的 Gemini API Key）
- [ ] 确保 API Key 有效且有足够的配额

## 2. 代码检查

- [ ] 确保所有功能测试通过
- [ ] 检查控制台是否有错误
- [ ] 测试搜索功能
- [ ] 测试图片生成
- [ ] 测试用户登录和数据保存

## 3. 构建测试

```bash
npm run build
```

- [ ] 构建成功，没有错误
- [ ] `dist` 目录已生成
- [ ] 检查 `dist` 目录中的文件

## 4. 本地预览

```bash
npm run preview
```

- [ ] 前端可以正常访问
- [ ] 所有功能正常工作

## 5. 生产环境测试

```bash
NODE_ENV=production npm start
```

- [ ] 服务器正常启动
- [ ] API 端点可以访问 (`/api/user`)
- [ ] 前端页面可以访问
- [ ] 所有功能正常

## 6. 安全检查

- [ ] `.env` 文件在 `.gitignore` 中
- [ ] API Key 没有硬编码在代码中
- [ ] 敏感信息不会提交到 Git

## 7. 部署平台选择

选择一个部署平台：

- [ ] **Railway** (推荐) - 最简单，支持全栈
- [ ] **Vercel** - 适合前端，需要配置后端
- [ ] **Render** - 免费套餐，简单易用
- [ ] **Netlify** - 需要配置 Functions
- [ ] **自托管** - 有自己的服务器

## 8. 部署后验证

- [ ] 网站可以正常访问
- [ ] HTTPS 已启用
- [ ] 搜索功能正常
- [ ] 图片生成正常
- [ ] 用户登录正常
- [ ] 数据保存正常
- [ ] 移动端访问正常

---

## 🚀 快速部署 (Railway)

1. 访问 https://railway.app
2. 使用 GitHub 登录
3. 新建项目 → Deploy from GitHub
4. 选择你的仓库
5. 添加环境变量：
   - `VITE_GEMINI_API_KEY`: 你的 API Key
   - `NODE_ENV`: `production`
6. 等待部署完成
7. 访问提供的 URL

完成！🎉

