# 🔄 立即更新 Vercel API Key

## ⚠️ 重要：必须在 Vercel 中更新环境变量

代码已经更新为最原始的 API Key，但**必须在 Vercel Dashboard 中更新环境变量才能生效**。

---

## 📋 更新步骤

### 1. 访问 Vercel Dashboard
👉 https://vercel.com/dashboard

### 2. 选择项目
点击你的项目：**Nihongo-Sensei-Translator**

### 3. 进入环境变量设置
- 点击 **Settings**（设置）
- 点击 **Environment Variables**（环境变量）

### 4. 更新 API Key
找到 `VITE_GEMINI_API_KEY` 变量：

**方法 A：编辑现有变量**
- 点击 `VITE_GEMINI_API_KEY` 右侧的 **Edit**（编辑）
- 将 Value 改为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- 确保所有环境都勾选：✅ Production ✅ Preview ✅ Development
- 点击 **Save**（保存）

**方法 B：删除后重新添加**
- 点击 `VITE_GEMINI_API_KEY` 右侧的 **Delete**（删除）
- 点击 **Add New**（添加新变量）
- Key: `VITE_GEMINI_API_KEY`
- Value: `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- Environment: 全部勾选 ✅
- 点击 **Save**（保存）

### 5. 重新部署
- 点击 **Deployments**（部署）
- 找到最新的部署记录
- 点击右侧的 **...**（三个点）
- 选择 **Redeploy**（重新部署）
- 确认重新部署

---

## ✅ 验证更新

### 方法 1：检查 Vercel 环境变量
1. 回到 **Settings → Environment Variables**
2. 确认 `VITE_GEMINI_API_KEY` 的值是：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`

### 方法 2：检查浏览器控制台
1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）
4. 输入以下代码：
   ```javascript
   console.log('API Key:', import.meta.env.VITE_GEMINI_API_KEY);
   ```
5. 应该显示：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`

### 方法 3：测试搜索功能
1. 在网站中搜索一个日语单词（例如：こんにちは）
2. 如果成功翻译，说明 API Key 已生效
3. 如果还是显示 "API quota exceeded"，可能是：
   - 这个 API Key 也达到了配额限制
   - 需要等待更长时间（有时需要 48 小时）
   - 需要创建全新的 API Key

---

## 🔑 当前 API Key

```
AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
```

这是最原始一开始使用的 API Key。

---

## ⏱️ 如果还是显示 "API quota exceeded"

如果更新后还是显示配额用完，可能的原因：

1. **这个 API Key 也达到了配额限制**
   - 即使是最原始的 key，如果之前使用过也可能达到限制
   - 解决方案：创建全新的 API Key

2. **配额重置需要更长时间**
   - Google 的配额重置可能需要 24-48 小时
   - 解决方案：等待更长时间

3. **需要创建全新的 API Key**
   - 访问：https://aistudio.google.com/app/apikey
   - 创建新的 API Key
   - 更新到 Vercel 环境变量

---

## 📝 检查清单

- [ ] 已在 Vercel Dashboard 找到 `VITE_GEMINI_API_KEY`
- [ ] 已将值更新为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- [ ] 已勾选所有环境（Production, Preview, Development）
- [ ] 已保存更改
- [ ] 已重新部署项目
- [ ] 已在浏览器中测试搜索功能

---

## 🆘 如果还是不行

如果更新后还是无法使用，请：

1. **检查 Vercel 部署日志**
   - Deployments → 最新部署 → 查看 Build Logs
   - 确认环境变量是否正确加载

2. **检查浏览器控制台**
   - 按 F12 → Console
   - 查看是否有错误信息

3. **创建全新的 API Key**
   - 访问：https://aistudio.google.com/app/apikey
   - 创建新 Key
   - 更新到 Vercel

