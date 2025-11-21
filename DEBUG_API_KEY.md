# 调试 API Key 问题

## 情况说明
- ✅ 代码中的 API Key 已更新
- ✅ Vercel 环境变量已更新
- ✅ 已重新部署
- ❌ 但还是显示 "API quota exceeded"

## 可能的原因

### 1. 新的 API Key 本身也有配额限制（最可能）

即使创建了新的 API Key，如果：
- 这个 Key 已经用完了今天的配额
- 或者这个 Key 关联的 Google Cloud 项目配额已用完
- 或者这个 Key 有更严格的限制

**解决方案：**
- 创建另一个新的 API Key（使用不同的 Google 账号或项目）
- 或者等待配额重置（24 小时后）

---

### 2. 需要验证 API Key 是否真的在使用

让我们确认网站实际使用的 API Key 是什么。

#### 在浏览器中检查：

1. **打开网站**：https://nihongo-sensei-translator.vercel.app
2. **按 F12** 打开开发者工具
3. **切换到 Network（网络）标签**
4. **尝试搜索一个单词**（比如 "hello"）
5. **找到对 `generativelanguage.googleapis.com` 的请求**
6. **点击这个请求**
7. **查看 Request URL**，找到 `key=` 参数
8. **确认这个 key 是否为**：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

如果显示的 key 不是最新的，说明：
- 环境变量没有正确设置
- 或者需要清除浏览器缓存
- 或者部署没有成功

---

### 3. 检查 API Key 在 Google Cloud Console 中的状态

#### 步骤：

1. **访问 Google Cloud Console**
   - https://console.cloud.google.com/
   - 登录你的 Google 账号

2. **选择项目**
   - 找到创建这个 API Key 时使用的项目

3. **检查 API 配额**
   - 导航到 **APIs & Services** → **Quotas**
   - 搜索 "Generative Language API"
   - 查看当前使用量和限制

4. **检查 API Key 状态**
   - 导航到 **APIs & Services** → **Credentials**
   - 找到你的 API Key：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`
   - 检查状态是否为 "Active"（活跃）
   - 检查是否有任何限制

5. **查看使用情况**
   - 导航到 **APIs & Services** → **Dashboard**
   - 选择 **Generative Language API**
   - 查看 **Metrics** 标签页
   - 查看请求数、错误率等统计

---

### 4. 测试 API Key 是否有效

#### 使用 curl 测试（在终端中）：

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o" \
  -H 'Content-Type: application/json' \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Hello"
      }]
    }]
  }'
```

#### 或者使用浏览器测试：

1. 打开浏览器
2. 访问以下 URL（替换 `YOUR_API_KEY` 为你的实际 key）：
   ```
   https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o
   ```
3. 如果显示错误，查看错误信息

**注意**：这个方法可能不会直接工作，因为需要 POST 请求。更好的方法是使用浏览器开发者工具。

---

### 5. 检查是否有多个 API Key 在使用

可能的情况：
- 本地开发使用一个 Key
- Vercel 生产环境使用另一个 Key
- 如果两个都在使用，可能会快速消耗配额

**检查方法：**
- 确认本地 `.env.local` 中的 Key
- 确认 Vercel 环境变量中的 Key
- 确保它们一致，或者使用不同的 Key 来区分

---

## 立即行动步骤

### 步骤 1: 验证网站使用的 API Key

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 F12 → Network 标签
3. 搜索一个单词
4. 查看请求 URL 中的 `key=` 参数
5. **告诉我这个 key 是什么**

### 步骤 2: 检查 Google Cloud Console

1. 访问：https://console.cloud.google.com/
2. 检查 API 配额使用情况
3. **告诉我配额是否已用完**

### 步骤 3: 创建新的 API Key（如果需要）

如果确认这个 Key 的配额已用完：

1. 访问：https://aistudio.google.com/app/apikey
2. 使用**不同的 Google 账号**创建新的 API Key
3. 或者等待 24 小时配额重置

---

## 临时解决方案

在问题解决之前，你可以：

1. **使用历史记录**：查看之前搜索过的单词，避免重复调用 API
2. **使用笔记本**：查看已保存的单词
3. **减少搜索频率**：避免连续快速搜索

---

## 需要的信息

请提供以下信息，这样我可以更好地帮助你：

1. **浏览器 Network 标签中显示的 API Key**（从请求 URL 中）
2. **Google Cloud Console 中的配额使用情况**
3. **错误信息的具体内容**（截图或完整文本）
4. **是否尝试过创建另一个新的 API Key**

