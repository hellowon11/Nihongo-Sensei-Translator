# 🔧 修复 API Key 错误

## ⚠️ 错误信息
```
API key not valid. Please pass a valid API key.
```

## 🔍 可能的原因

### 1. 开发服务器没有重启
环境变量（`.env.local`）只有在重启开发服务器后才会生效。

### 2. API Key 无效
- 可能是示例 Key
- 可能已过期或被禁用
- 可能复制错误

---

## ✅ 解决步骤

### 步骤 1: 确认 API Key 是否正确

**重要问题**：这个 API Key `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik` 是你从 Google AI Studio 创建的吗？

- ✅ **如果是**：继续步骤 2
- ❌ **如果不是**：需要重新创建 API Key（见下方）

### 步骤 2: 重启开发服务器

1. **停止当前服务器**
   - 在运行 `npm run dev` 的终端窗口
   - 按 `Ctrl + C` 停止服务器

2. **重新启动服务器**
   ```bash
   npm run dev
   ```

3. **测试应用**
   - 刷新浏览器
   - 尝试搜索一个单词
   - 检查是否还有错误

### 步骤 3: 如果还是不行，重新创建 API Key

如果重启后还是报错，说明 API Key 可能无效，需要重新创建：

1. **访问 Google AI Studio**
   - https://aistudio.google.com/app/apikey

2. **创建新的 API Key**
   - 点击 "Create API Key"
   - 选择项目
   - 复制新的 API Key

3. **更新 `.env.local` 文件**
   - 用新的 API Key 替换旧的

4. **重启开发服务器**

---

## 🔑 如何确认 API Key 是否有效

### 方法 1: 在 Google AI Studio 检查
1. 访问：https://aistudio.google.com/app/apikey
2. 查看你的 API Keys 列表
3. 确认 Key 状态是 "Active"

### 方法 2: 测试 API Key
访问这个 URL（替换 YOUR_API_KEY）：
```
https://generativelanguage.googleapis.com/v1beta/models?key=YOUR_API_KEY
```

如果返回模型列表，说明 Key 有效。
如果返回错误，说明 Key 无效。

---

## 📝 快速检查清单

- [ ] 确认 API Key 是从 Google AI Studio 创建的（不是示例）
- [ ] 已重启开发服务器（`Ctrl + C` 然后 `npm run dev`）
- [ ] `.env.local` 文件内容正确
- [ ] API Key 格式正确（以 `AIzaSy` 开头）
- [ ] 浏览器已刷新

---

## 🆘 如果还是不行

1. **检查 `.env.local` 文件**
   - 确认文件在项目根目录
   - 确认内容格式正确：`VITE_GEMINI_API_KEY=你的Key`

2. **检查控制台**
   - 打开浏览器开发者工具（F12）
   - 查看 Console 标签
   - 看看是否有其他错误信息

3. **重新创建 API Key**
   - 在 Google AI Studio 创建新的 Key
   - 更新 `.env.local`
   - 重启服务器

---

## 💡 提示

- 环境变量更改后**必须重启**开发服务器
- API Key 只显示一次，要立即保存
- 确保 API Key 没有多余的空格或换行

