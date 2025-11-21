# ⚡ Vercel 快速部署指南

## 🎯 5分钟快速部署

### 步骤 1: 推送到 GitHub (2分钟)

```bash
# 1. 初始化 Git（如果还没有）
git init

# 2. 添加所有文件
git add .

# 3. 提交
git commit -m "Ready for Vercel deployment"

# 4. 在 GitHub 创建新仓库（访问 https://github.com/new）
#    然后执行以下命令（替换 YOUR_USERNAME 和 REPO_NAME）:
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### 步骤 2: 在 Vercel 部署 (3分钟)

1. **访问**: https://vercel.com
2. **登录**: 使用 GitHub 账号登录
3. **导入项目**: 
   - 点击 "Add New..." → "Project"
   - 选择你的仓库
   - 点击 "Import"

4. **配置设置**:
   - **Framework Preset**: 选择 "Other" 或 "Vite"
   - **Root Directory**: `.` (默认)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. **添加环境变量**:
   - 点击 "Environment Variables"
   - 添加: `VITE_GEMINI_API_KEY` = 你的 API Key
   - 添加: `NODE_ENV` = `production`
   - 选择所有环境（Production, Preview, Development）

6. **部署**: 点击 "Deploy"

7. **完成**: 等待 1-3 分钟，获取你的 URL！

---

## ✅ 部署后检查

访问你的 Vercel URL，测试：
- [ ] 搜索功能
- [ ] 图片生成
- [ ] 用户登录
- [ ] 数据保存

---

## 📝 详细教程

查看 [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md) 获取完整详细教程。

---

## 🐛 常见问题

**Q: 构建失败？**
- 检查环境变量是否设置
- 查看构建日志

**Q: API 404？**
- 确保 `api/index.js` 文件存在
- 检查 `vercel.json` 配置

**Q: 环境变量不生效？**
- 确保变量名是 `VITE_GEMINI_API_KEY`（必须有 `VITE_` 前缀）
- 重新部署

