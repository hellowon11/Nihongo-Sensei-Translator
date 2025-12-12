# 解决 API Quota Exceeded 问题

## 问题说明
当看到 "API quota exceeded. Please check your Google API key limits." 错误时，说明你的 Google Gemini API Key 的免费配额已经用完了。

## 解决方案

### 方案 1: 检查并等待配额重置（推荐）

Google Gemini API 的免费配额通常是：
- **每分钟请求数**：通常 15-60 次/分钟
- **每天请求数**：通常 1,500 次/天
- **配额重置时间**：每天 UTC 时间 00:00 重置

**操作步骤：**
1. 等待 24 小时，配额会自动重置
2. 或者等到 UTC 00:00（北京时间早上 8:00）

---

### 方案 2: 创建新的 API Key

如果急需使用，可以创建新的 API Key：

#### 步骤 1: 访问 Google AI Studio
1. 打开：https://aistudio.google.com/app/apikey
2. 登录你的 Google 账号

#### 步骤 2: 创建新 API Key
1. 点击 **"Create API Key"**（创建 API Key）
2. 选择项目（或创建新项目）
3. 复制新的 API Key（格式：`AIzaSy...`）

#### 步骤 3: 更新代码和环境变量
1. 告诉我新的 API Key，我会帮你更新代码
2. 在 Vercel Dashboard 更新环境变量 `VITE_GEMINI_API_KEY`
3. 重新部署项目

---

### 方案 3: 检查配额使用情况

#### 在 Google Cloud Console 查看配额
1. 访问：https://console.cloud.google.com/
2. 选择你的项目
3. 导航到 **APIs & Services** → **Quotas**
4. 搜索 "Generative Language API"
5. 查看当前使用量和限制

#### 查看 API 使用情况
1. 访问：https://console.cloud.google.com/apis/dashboard
2. 选择 **Generative Language API**
3. 查看 **Metrics** 标签页
4. 可以看到请求数、错误率等统计

---

### 方案 4: 升级到付费计划（如果需要更高配额）

如果你需要更高的配额：
1. 访问：https://cloud.google.com/vertex-ai/pricing
2. 查看 Gemini API 的定价
3. 在 Google Cloud Console 中启用付费账户
4. 设置配额限制和预算警报

---

## 临时解决方案

### 减少 API 调用
1. **避免频繁搜索**：不要连续快速搜索多个单词
2. **使用缓存**：已经搜索过的单词会保存在历史记录中，可以直接查看
3. **批量学习**：一次搜索后，仔细学习所有内容，减少重复搜索

### 检查是否有多个环境在使用同一个 Key
- 确保本地开发、Vercel 生产环境使用的是不同的 API Key（如果可能）
- 或者确保所有环境都使用同一个 Key，避免重复消耗配额

---

## 快速检查清单

- [ ] 确认 Vercel 环境变量已更新为最新的 API Key
- [ ] 检查 Google Cloud Console 中的配额使用情况
- [ ] 等待配额重置（24 小时后）
- [ ] 或者创建新的 API Key 并更新
- [ ] 减少不必要的 API 调用

---

## 如何避免配额用完

1. **合理使用**：不要频繁测试或重复搜索相同内容
2. **使用历史记录**：查看之前搜索过的单词，避免重复调用 API
3. **监控使用量**：定期检查 Google Cloud Console 中的配额使用情况
4. **考虑付费**：如果使用量大，考虑升级到付费计划

---

## 当前 API Key 状态

- **当前 Key**: `AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`
- **状态**: 配额已用完
- **建议**: 创建新的 API Key 或等待配额重置

---

## 需要帮助？

如果你创建了新的 API Key，告诉我，我会帮你：
1. 更新代码中的 fallback key
2. 提供更新 Vercel 环境变量的详细步骤
3. 重新部署项目

