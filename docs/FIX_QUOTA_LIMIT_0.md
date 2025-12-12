# 🚨 修复配额限制为 0 的问题

## 📋 问题诊断

根据错误日志，问题已明确：

### ✅ 正常的部分：
- API Key 已正确加载：`AIzaSyAK5b...6Dik`
- 环境变量配置正确
- 代码运行正常

### ❌ 问题所在：
```
limit: 0
Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests
Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_input_token_count
model: gemini-2.0-flash-exp
```

**关键问题**：配额限制显示为 `0`，说明：
1. 免费层配额已完全用完
2. 或者这个 API Key 被限制/禁用了
3. 或者需要启用付费计划

---

## 🔧 解决方案

### 方案 1：创建全新的 API Key（推荐）

这是最直接的解决方案。

#### 步骤：

1. **访问 Google AI Studio**
   - 打开：https://aistudio.google.com/app/apikey

2. **创建新的 API Key**
   - 点击 **Create API Key**（创建 API Key）
   - 选择项目（或创建新项目）
   - 复制新的 API Key

3. **更新到 Vercel**
   - 访问：https://vercel.com/dashboard
   - 选择项目 → Settings → Environment Variables
   - 编辑 `VITE_GEMINI_API_KEY`
   - 将值改为新的 API Key
   - 保存

4. **重新部署**
   - Deployments → 最新部署 → ... → Redeploy

---

### 方案 2：检查 Google Cloud Console 配额设置

可能需要在 Google Cloud Console 中启用或调整配额。

#### 步骤：

1. **访问 Google Cloud Console**
   - 打开：https://console.cloud.google.com/

2. **检查 API 和服务**
   - 进入 **APIs & Services** → **Enabled APIs**
   - 确认 **Generative Language API** 已启用

3. **检查配额**
   - 进入 **APIs & Services** → **Quotas**
   - 搜索 `generativelanguage.googleapis.com`
   - 查看配额限制和使用情况

4. **检查计费**
   - 进入 **Billing**（计费）
   - 确认账户状态正常
   - 某些情况下，即使免费层也需要启用计费账户

---

### 方案 3：尝试使用其他模型

如果 `gemini-2.0-flash-exp` 有限制，可以尝试其他模型。

#### 可用的模型：

- `gemini-1.5-flash` - 更稳定的版本
- `gemini-1.5-pro` - 更强大的版本
- `gemini-pro` - 标准版本

#### 修改代码：

在 `services/geminiService.ts` 中，修改：

```typescript
// 当前
const TEXT_MODEL = "gemini-2.0-flash-exp";

// 改为
const TEXT_MODEL = "gemini-1.5-flash"; // 或其他模型
```

---

## 🎯 推荐操作步骤

### 立即执行：

1. **创建全新的 API Key**
   - 访问：https://aistudio.google.com/app/apikey
   - 创建新 Key
   - 更新到 Vercel 环境变量
   - 重新部署

2. **如果新 Key 还是不行，检查 Google Cloud Console**
   - 确认 API 已启用
   - 检查配额设置
   - 确认计费账户状态

3. **如果还是不行，考虑切换模型**
   - 从 `gemini-2.0-flash-exp` 切换到 `gemini-1.5-flash`

---

## 📊 错误详情分析

### 错误信息：
```
limit: 0
Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests
Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_input_token_count
model: gemini-2.0-flash-exp
```

### 含义：
- **免费层请求配额**：0（已用完或被禁用）
- **免费层输入 token 配额**：0（已用完或被禁用）
- **使用的模型**：`gemini-2.0-flash-exp`（实验性模型，可能有额外限制）

---

## 🔍 检查清单

- [ ] 已创建全新的 API Key
- [ ] 已更新到 Vercel 环境变量
- [ ] 已重新部署项目
- [ ] 已在浏览器中测试
- [ ] 如果还是不行，已检查 Google Cloud Console
- [ ] 如果还是不行，已尝试切换模型

---

## 🆘 如果创建新 Key 还是不行

如果创建全新的 API Key 后还是显示 `limit: 0`，可能的原因：

1. **Google Cloud 项目配额被限制**
   - 需要在 Google Cloud Console 中检查项目配额
   - 可能需要启用计费账户（即使使用免费层）

2. **API 未正确启用**
   - 需要在 Google Cloud Console 中启用 Generative Language API

3. **账户级别限制**
   - 可能需要联系 Google 支持

---

## 💡 下一步

**立即执行**：
1. 访问 https://aistudio.google.com/app/apikey
2. 创建全新的 API Key
3. 更新到 Vercel
4. 重新部署
5. 测试

创建新 Key 后告诉我结果！

