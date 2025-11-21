# 🔐 Vercel 环境变量配置指南

## 📋 需要在 Vercel 设置的环境变量

在 Vercel 项目设置中，你需要添加以下环境变量：

---

## 环境变量列表

### 1. VITE_GEMINI_API_KEY（必需）

**用途**: Google Gemini API 密钥，用于 AI 文本分析和翻译

**如何获取**:
1. 访问: https://aistudio.google.com/app/apikey
2. 登录你的 Google 账号
3. 点击 "Create API Key"
4. 复制生成的 API Key

**在 Vercel 中设置**:
- **Key**: `VITE_GEMINI_API_KEY`
- **Value**: `你的实际 API Key`（例如：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`）
- **环境**: ✅ Production, ✅ Preview, ✅ Development（全选）

---

### 2. NODE_ENV（必需）

**用途**: 标识运行环境为生产环境

**在 Vercel 中设置**:
- **Key**: `NODE_ENV`
- **Value**: `production`
- **环境**: ✅ Production, ✅ Preview, ✅ Development（全选）

---

## 📝 在 Vercel 中设置的详细步骤

### 步骤 1: 进入项目设置

1. 登录 Vercel: https://vercel.com
2. 选择你的项目 `Nihongo-Sensei-Translator`
3. 点击 **"Settings"** 标签
4. 在左侧菜单点击 **"Environment Variables"**

### 步骤 2: 添加第一个变量

1. 在 "Environment Variables" 页面，找到输入框
2. 填写：
   - **Key**: `VITE_GEMINI_API_KEY`
   - **Value**: 粘贴你的 Gemini API Key
3. 在 "Environment" 部分，勾选：
   - ✅ Production
   - ✅ Preview  
   - ✅ Development
4. 点击 **"Add"** 或 **"Save"**

### 步骤 3: 添加第二个变量

1. 再次填写：
   - **Key**: `NODE_ENV`
   - **Value**: `production`
2. 在 "Environment" 部分，勾选：
   - ✅ Production
   - ✅ Preview
   - ✅ Development
3. 点击 **"Add"** 或 **"Save"**

### 步骤 4: 重新部署

环境变量添加后，需要重新部署才能生效：

1. 点击 **"Deployments"** 标签
2. 找到最新的部署
3. 点击右侧的 **"..."** 菜单
4. 选择 **"Redeploy"**
5. 确认重新部署

---

## ✅ 验证环境变量

部署完成后，检查：

1. **查看部署日志**
   - 在 "Deployments" → 选择部署 → "Build Logs"
   - 确认没有环境变量相关的错误

2. **测试应用**
   - 访问你的 Vercel URL
   - 尝试搜索一个单词
   - 如果功能正常，说明环境变量配置成功

---

## 🔍 环境变量检查清单

- [ ] `VITE_GEMINI_API_KEY` 已添加
- [ ] `NODE_ENV` 已添加
- [ ] 两个变量都选择了所有环境（Production, Preview, Development）
- [ ] 已重新部署应用
- [ ] 应用功能正常

---

## ⚠️ 重要提示

1. **API Key 安全**
   - 不要将 API Key 提交到 Git
   - 只在 Vercel 环境变量中设置
   - 定期检查 API Key 使用情况

2. **变量名格式**
   - Vite 需要 `VITE_` 前缀
   - 确保拼写正确：`VITE_GEMINI_API_KEY`

3. **重新部署**
   - 添加环境变量后必须重新部署
   - 否则新变量不会生效

---

## 🆘 如果遇到问题

### 问题: 环境变量不生效

**解决方法**:
1. 确认变量名正确（`VITE_GEMINI_API_KEY`）
2. 确认已选择所有环境
3. 重新部署应用
4. 清除浏览器缓存

### 问题: API Key 错误

**解决方法**:
1. 检查 API Key 是否正确复制
2. 确认 API Key 有效（在 Google AI Studio 检查）
3. 确认 API Key 有足够的配额

---

## 📞 需要帮助？

如果配置遇到问题：
1. 查看 Vercel 部署日志
2. 检查环境变量是否正确设置
3. 参考 Vercel 文档: https://vercel.com/docs/environment-variables

