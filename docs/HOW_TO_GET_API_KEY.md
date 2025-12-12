# 🔑 如何获取 Google Gemini API Key

## 📋 步骤详解

### 步骤 1: 访问 Google AI Studio

1. **打开浏览器**
2. **访问**: https://aistudio.google.com/app/apikey
   - 或者访问: https://aistudio.google.com
   - 然后点击 "Get API Key" 或 "API Keys"

### 步骤 2: 登录 Google 账号

1. 如果没有登录，会要求你登录
2. 使用你的 Google 账号登录（Gmail 账号即可）

### 步骤 3: 创建 API Key

1. **点击 "Create API Key"** 按钮
   - 可能在页面顶部或中间位置
   - 按钮通常是蓝色或绿色的

2. **选择项目**（如果是第一次）
   - 可以选择 "Create API key in new project"
   - 或者选择现有项目
   - 点击 "Create API key in new project" 最简单

3. **复制 API Key**
   - API Key 会显示在页面上
   - 格式类似：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
   - **立即复制**（只显示一次！）
   - 点击 "Copy" 按钮或手动复制

### 步骤 4: 保存 API Key

⚠️ **重要**: 将 API Key 保存在安全的地方，因为只显示一次！

---

## 🎯 快速链接

**直接访问获取 API Key**:
👉 https://aistudio.google.com/app/apikey

---

## 📸 详细步骤（带说明）

### 页面 1: Google AI Studio 首页
- 访问 https://aistudio.google.com
- 点击右上角 "Get API Key" 或 "API Keys"

### 页面 2: API Keys 页面
- 你会看到 "Create API Key" 按钮
- 点击它

### 页面 3: 选择项目
- 选择 "Create API key in new project"（推荐）
- 或者选择现有项目
- 点击 "Create API key in new project"

### 页面 4: API Key 生成
- 会显示你的 API Key
- **立即复制**（格式：`AIzaSy...`）
- 保存到安全的地方

---

## ⚠️ 重要提示

1. **API Key 只显示一次**
   - 如果关闭页面，需要重新创建
   - 建议立即复制并保存

2. **免费额度**
   - Google Gemini API 有免费额度
   - 足够个人使用和学习

3. **安全**
   - 不要分享你的 API Key
   - 不要提交到 Git
   - 只在 Vercel 环境变量中使用

---

## 🔍 如果找不到 API Key 按钮

### 方法 1: 直接访问
访问: https://aistudio.google.com/app/apikey

### 方法 2: 通过 Google Cloud Console
1. 访问: https://console.cloud.google.com
2. 选择或创建项目
3. 启用 "Generative Language API"
4. 创建凭据 → API Key

### 方法 3: 搜索
在 Google 搜索: "Google Gemini API Key" 或 "Google AI Studio API Key"

---

## ✅ 获取到 API Key 后

1. **复制 API Key**（格式类似：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`）

2. **在 Vercel 中设置**:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: 粘贴你复制的 API Key
   - 环境: 全选

3. **重新部署应用**

---

## 🆘 需要帮助？

如果遇到问题：
1. 确保使用 Google 账号登录
2. 检查是否在正确的地区（某些地区可能有限制）
3. 尝试使用不同的浏览器
4. 查看 Google AI Studio 帮助文档

---

## 📝 示例 API Key 格式

API Key 通常看起来像这样：
```
AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
```

特点：
- 以 `AIzaSy` 开头
- 大约 39 个字符
- 包含字母和数字

---

## 🎉 完成！

获取到 API Key 后，就可以在 Vercel 中配置了！

