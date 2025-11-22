# 🔑 创建新的 Google Gemini API Key - 详细步骤

## 📋 完整步骤指南

### 步骤 1：访问 Google AI Studio

1. 打开浏览器
2. 访问：**https://aistudio.google.com/app/apikey**
3. 使用你的 Google 账号登录

---

### 步骤 2：创建新的 API Key

1. 在页面中，点击 **Create API Key**（创建 API Key）按钮
2. 选择项目：
   - 如果已有项目，选择一个项目
   - 如果没有项目，点击 **Create new project**（创建新项目）
3. 等待 API Key 生成
4. **立即复制** API Key（格式类似：`AIzaSy...`）
   - ⚠️ **重要**：API Key 只显示一次，请立即复制保存

---

### 步骤 3：更新到 Vercel

1. **访问 Vercel Dashboard**
   - 打开：https://vercel.com/dashboard
   - 登录你的账号

2. **选择项目**
   - 点击项目：**Nihongo-Sensei-Translator**

3. **进入环境变量设置**
   - 点击 **Settings**（设置）
   - 点击 **Environment Variables**（环境变量）

4. **更新 API Key**
   - 找到 `VITE_GEMINI_API_KEY`
   - 点击右侧的 **Edit**（编辑）
   - 将 Value 改为新的 API Key
   - 确保所有环境都勾选：✅ Production ✅ Preview ✅ Development
   - 点击 **Save**（保存）

---

### 步骤 4：重新部署

1. 点击 **Deployments**（部署）
2. 找到最新的部署记录
3. 点击右侧的 **...**（三个点）
4. 选择 **Redeploy**（重新部署）
5. 确认重新部署
6. 等待部署完成（通常 1-3 分钟）

---

### 步骤 5：验证

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）
4. 尝试搜索一个单词（例如：こんにちは）
5. 查看控制台输出

#### ✅ 应该看到：
```
[Gemini Service] API Key loaded: AIzaSy...（新 Key 的前几个字符）
```

#### ❌ 如果还是显示配额错误：
- 可能需要等待几分钟让新 Key 生效
- 或者需要检查 Google Cloud Console 中的配额设置

---

## 🔍 如果新 Key 还是不行

### 检查 Google Cloud Console

1. **访问 Google Cloud Console**
   - 打开：https://console.cloud.google.com/

2. **检查 API 是否启用**
   - 进入 **APIs & Services** → **Enabled APIs**
   - 搜索 "Generative Language API"
   - 确认已启用

3. **检查配额**
   - 进入 **APIs & Services** → **Quotas**
   - 搜索 `generativelanguage.googleapis.com`
   - 查看配额限制

4. **检查计费**
   - 进入 **Billing**（计费）
   - 确认账户状态正常
   - 某些情况下，即使免费层也需要启用计费账户

---

## ⚠️ 重要提示

1. **API Key 安全**
   - 不要将 API Key 分享给他人
   - 不要提交到公开的 Git 仓库
   - 只在 Vercel 环境变量中设置

2. **配额限制**
   - 免费层有配额限制
   - 如果使用量大，可能需要启用付费计划

3. **模型限制**
   - `gemini-2.0-flash-exp` 是实验性模型，可能有额外限制
   - 如果新 Key 还是不行，可以考虑切换到 `gemini-1.5-flash`

---

## 📝 检查清单

- [ ] 已访问 Google AI Studio
- [ ] 已创建新的 API Key
- [ ] 已复制并保存新 Key
- [ ] 已在 Vercel 中更新环境变量
- [ ] 已重新部署项目
- [ ] 已测试搜索功能
- [ ] 如果还是不行，已检查 Google Cloud Console

---

## 🆘 需要帮助？

如果创建新 Key 后还是不行，请提供：
1. 新 Key 的前几个字符（例如：`AIzaSy...`）
2. 浏览器控制台的错误信息
3. Google Cloud Console 中的配额信息

这样我可以进一步诊断问题。

