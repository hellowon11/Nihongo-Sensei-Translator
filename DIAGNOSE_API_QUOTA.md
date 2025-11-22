# 🔍 诊断 API Quota 问题

## 问题描述
正式网站显示 "API quota exceeded"，即使已经过了一天。

## 🔎 诊断步骤

### 1. 检查浏览器控制台（最重要）

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）标签
4. 尝试搜索一个单词（例如：こんにちは）
5. 查看控制台输出，寻找以下信息：

#### ✅ 正常情况应该看到：
```
[Gemini Service] API Key loaded: AIzaSyAK5...6Dik
```

#### ❌ 如果看到这些，说明环境变量未设置：
```
[Gemini Service] ⚠️ API Key NOT FOUND in environment variables!
[Gemini Service] Checked: import.meta.env.VITE_GEMINI_API_KEY = undefined
[Gemini Service] Using fallback key (may not work if quota exceeded)
```

#### 📋 如果看到错误，查看详细信息：
```
[Gemini Service] API Error Details:
[Gemini Service] Status: 429
[Gemini Service] Error Response: {...}
[Gemini Service] API Key used: AIzaSyAK5...6Dik
```

---

### 2. 检查 Vercel 环境变量

1. 访问：https://vercel.com/dashboard
2. 选择项目 → **Settings** → **Environment Variables**
3. 确认以下变量存在：

#### 必须存在的变量：
- ✅ `VITE_GEMINI_API_KEY` = `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- ✅ `VITE_SUPABASE_URL` = `https://hogpxvwutshsqwesxbpn.supabase.co`
- ✅ `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

#### 检查要点：
- [ ] 变量名完全正确（注意大小写和 `VITE_` 前缀）
- [ ] 值完全正确（没有多余空格）
- [ ] 所有环境都勾选（Production, Preview, Development）
- [ ] 变量已保存

---

### 3. 检查 Vercel 部署日志

1. 访问：https://vercel.com/dashboard
2. 选择项目 → **Deployments**
3. 点击最新的部署
4. 查看 **Build Logs**（构建日志）

#### 查找环境变量：
在构建日志中搜索 `VITE_GEMINI_API_KEY`，确认：
- ✅ 环境变量在构建时可用
- ❌ 如果找不到，说明环境变量未正确设置

---

### 4. 验证 API Key 是否真的配额用完

#### 方法 A：使用 curl 测试（在终端中）

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik" \
  -H 'Content-Type: application/json' \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Translate hello to Japanese"
      }]
    }]
  }'
```

#### 如果返回 429 错误：
```json
{
  "error": {
    "code": 429,
    "message": "Resource has been exhausted (e.g. check quota).",
    "status": "RESOURCE_EXHAUSTED"
  }
}
```
→ **说明 API Key 真的配额用完了**

#### 如果返回 200 成功：
```json
{
  "candidates": [...]
}
```
→ **说明 API Key 正常，问题在 Vercel 环境变量**

---

### 5. 检查 Google Cloud Console

1. 访问：https://console.cloud.google.com/
2. 选择你的项目
3. 进入 **APIs & Services** → **Credentials**
4. 找到你的 API Key
5. 查看 **Quotas**（配额）和 **Usage**（使用情况）

#### 检查要点：
- [ ] API Key 是否启用
- [ ] Gemini API 是否已启用
- [ ] 配额限制是多少
- [ ] 当前使用量是多少
- [ ] 配额重置时间

---

## 🛠️ 解决方案

### 情况 1：Vercel 环境变量未设置或错误

**症状**：浏览器控制台显示 "API Key NOT FOUND"

**解决**：
1. 在 Vercel Dashboard 中设置 `VITE_GEMINI_API_KEY`
2. 确保值正确：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
3. 勾选所有环境
4. **重新部署**（重要！）

---

### 情况 2：API Key 真的配额用完

**症状**：curl 测试返回 429 错误

**解决**：
1. **等待更长时间**（有时需要 48 小时，不是 24 小时）
2. **创建全新的 API Key**：
   - 访问：https://aistudio.google.com/app/apikey
   - 创建新 Key
   - 更新到 Vercel 环境变量
   - 重新部署

---

### 情况 3：环境变量已设置但未生效

**症状**：Vercel 环境变量已设置，但浏览器控制台显示未找到

**解决**：
1. **删除旧变量后重新添加**：
   - 删除 `VITE_GEMINI_API_KEY`
   - 重新添加，确保拼写正确
   - 保存
2. **清除 Vercel 构建缓存**：
   - Settings → General → Clear Build Cache
3. **重新部署**：
   - Deployments → 最新部署 → ... → Redeploy

---

## 📊 诊断检查清单

- [ ] 已检查浏览器控制台，查看 API Key 加载情况
- [ ] 已检查 Vercel 环境变量设置
- [ ] 已检查 Vercel 部署日志
- [ ] 已使用 curl 测试 API Key
- [ ] 已检查 Google Cloud Console 配额
- [ ] 已尝试重新部署
- [ ] 已尝试清除构建缓存

---

## 🆘 如果还是不行

如果以上步骤都完成但还是不行，请提供：

1. **浏览器控制台的完整输出**（截图或复制文本）
2. **Vercel 环境变量截图**（隐藏实际 Key 值）
3. **curl 测试结果**
4. **Google Cloud Console 配额截图**

这样我可以更准确地诊断问题。

