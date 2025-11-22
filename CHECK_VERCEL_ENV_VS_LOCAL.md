# 🔍 检查 Vercel 正式版 vs 本地环境变量

## 📋 两个环境变量配置

### 1. `.env.local` - 本地开发环境
- **位置**：项目根目录的 `.env.local` 文件
- **用途**：本地开发服务器（`npm run dev`）
- **影响范围**：只影响本地 `http://localhost:3001` 或 `http://localhost:5173`
- **不会影响**：Vercel 正式网站

### 2. Vercel 环境变量 - 正式网站环境
- **位置**：Vercel Dashboard → Settings → Environment Variables
- **用途**：正式网站（`https://nihongo-sensei-translator.vercel.app`）
- **影响范围**：只影响 Vercel 部署的网站
- **不会影响**：本地开发服务器

---

## ⚠️ 重要区别

**这两个环境变量是独立的！**

- 更新 `.env.local` → **不会**更新 Vercel 正式网站
- 更新 Vercel 环境变量 → **不会**影响本地开发

---

## 🔍 检查 Vercel 正式版环境变量

### 步骤 1：访问 Vercel Dashboard

1. 打开：https://vercel.com/dashboard
2. 登录你的账号
3. 选择项目：**Nihongo-Sensei-Translator**

---

### 步骤 2：检查环境变量

1. 点击 **Settings**（设置）
2. 点击 **Environment Variables**（环境变量）
3. 查找以下变量：

#### 必须存在的变量：

**1. VITE_GEMINI_API_KEY**
- 应该的值：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- 检查：是否是这个值？如果不是，需要更新

**2. VITE_SUPABASE_URL**
- 应该的值：`https://hogpxvwutshsqwesxbpn.supabase.co`

**3. VITE_SUPABASE_ANON_KEY**
- 应该的值：`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E`

---

### 步骤 3：检查当前值

在 Vercel Dashboard 中，查看 `VITE_GEMINI_API_KEY` 的值：

#### ❌ 如果是旧值（例如）：
- `AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`（之前的 key）
- 或其他旧值

→ **需要更新为新值**

#### ✅ 如果是新值：
- `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`（原始 key）

→ **已经是最新的**

---

## 🔄 更新 Vercel 环境变量

如果 Vercel 中的 `VITE_GEMINI_API_KEY` 不是最新值，需要更新：

### 方法 1：编辑现有变量

1. 在环境变量列表中，找到 `VITE_GEMINI_API_KEY`
2. 点击右侧的 **Edit**（编辑）
3. 将 Value 改为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
4. 确保所有环境都勾选：✅ Production ✅ Preview ✅ Development
5. 点击 **Save**（保存）

### 方法 2：删除后重新添加

1. 删除旧的 `VITE_GEMINI_API_KEY`
2. 点击 **Add New**
3. Key: `VITE_GEMINI_API_KEY`
4. Value: `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
5. Environment: 全部勾选
6. 点击 **Save**

---

## 🚀 重新部署

**⚠️ 重要**：更新环境变量后，必须重新部署才能生效！

1. 点击 **Deployments**（部署）
2. 找到最新的部署记录
3. 点击右侧的 **...**（三个点）
4. 选择 **Redeploy**（重新部署）
5. 确认重新部署

---

## ✅ 验证更新

### 方法 1：检查浏览器控制台

1. 打开正式网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）
4. 尝试搜索一个单词
5. 查看控制台输出：

**应该看到：**
```
[Gemini Service] API Key loaded: AIzaSyAK5...6Dik
```

**如果看到旧值或其他值：**
→ 说明环境变量未更新或未重新部署

---

### 方法 2：检查 Vercel 部署日志

1. 在 Vercel Dashboard → **Deployments**
2. 点击最新的部署
3. 查看 **Build Logs**（构建日志）
4. 搜索 `VITE_GEMINI_API_KEY`，确认值是否正确

---

## 📊 对比表

| 配置 | 位置 | 影响范围 | 当前值 |
|------|------|----------|--------|
| **本地开发** | `.env.local` | `localhost:3001` | `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik` ✅ |
| **正式网站** | Vercel Dashboard | `nihongo-sensei-translator.vercel.app` | **需要检查** ⚠️ |

---

## 🎯 快速检查清单

- [ ] 已访问 Vercel Dashboard
- [ ] 已检查 `VITE_GEMINI_API_KEY` 的值
- [ ] 已确认值是否为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- [ ] 如果不是，已更新为新值
- [ ] 已重新部署项目
- [ ] 已在浏览器控制台验证

---

## 💡 总结

**问题很可能是**：Vercel 正式版的环境变量还是旧的 API Key！

**解决方案**：
1. 检查 Vercel Dashboard 中的 `VITE_GEMINI_API_KEY`
2. 如果不是 `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`，更新它
3. 重新部署

请检查 Vercel Dashboard 中的环境变量，告诉我当前的值是什么！

