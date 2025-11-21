# Vercel Environment Variables - 完整列表

## 所有需要的环境变量

### 1. VITE_GEMINI_API_KEY（必需）
**用途**: Google Gemini API Key，用于日语翻译和分析功能

**值**: 
```
AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o
```

**设置位置**: 
- Vercel Dashboard → Settings → Environment Variables
- 变量名: `VITE_GEMINI_API_KEY`
- 环境: ✅ Production ✅ Preview ✅ Development

---

### 2. VITE_SUPABASE_URL（必需）
**用途**: Supabase 数据库 URL，用于用户数据存储

**值**: 
```
https://hogpxvwutshsqwesxbpn.supabase.co
```

**设置位置**: 
- Vercel Dashboard → Settings → Environment Variables
- 变量名: `VITE_SUPABASE_URL`
- 环境: ✅ Production ✅ Preview ✅ Development

---

### 3. VITE_SUPABASE_ANON_KEY（必需）
**用途**: Supabase 匿名密钥，用于数据库访问

**值**: 
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
```

**设置位置**: 
- Vercel Dashboard → Settings → Environment Variables
- 变量名: `VITE_SUPABASE_ANON_KEY`
- 环境: ✅ Production ✅ Preview ✅ Development

---

## 完整环境变量列表（复制粘贴用）

### 在 Vercel Dashboard 中设置：

#### 变量 1: VITE_GEMINI_API_KEY
```
Key: VITE_GEMINI_API_KEY
Value: AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o
Environment: ✅ Production ✅ Preview ✅ Development
```

#### 变量 2: VITE_SUPABASE_URL
```
Key: VITE_SUPABASE_URL
Value: https://hogpxvwutshsqwesxbpn.supabase.co
Environment: ✅ Production ✅ Preview ✅ Development
```

#### 变量 3: VITE_SUPABASE_ANON_KEY
```
Key: VITE_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
Environment: ✅ Production ✅ Preview ✅ Development
```

---

## 设置步骤

### 在 Vercel Dashboard 中：

1. **访问**: https://vercel.com/dashboard
2. **选择项目**: Nihongo-Sensei-Translator
3. **进入**: Settings → Environment Variables
4. **添加每个变量**:
   - 点击 "Add New"
   - 输入 Key（变量名）
   - 输入 Value（值）
   - 勾选所有环境（Production, Preview, Development）
   - 点击 "Save"
5. **重复步骤 4** 添加所有 3 个变量
6. **重新部署**: Deployments → 最新部署 → ... → Redeploy

---

## 本地开发环境变量

### .env.local 文件（本地开发用）

在项目根目录创建 `.env.local` 文件：

```env
# Google Gemini API Key
VITE_GEMINI_API_KEY=AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o

# Supabase Configuration
VITE_SUPABASE_URL=https://hogpxvwutshsqwesxbpn.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
```

**重要**: 
- `.env.local` 文件不会被 Git 提交（已在 .gitignore 中）
- 只用于本地开发
- Vercel 部署使用 Dashboard 中设置的环境变量

---

## 验证环境变量

### 在浏览器中检查：

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 Console（控制台）标签
4. 输入以下代码：

```javascript
console.log('Gemini API Key:', import.meta.env.VITE_GEMINI_API_KEY ? 'SET' : 'NOT SET');
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL ? 'SET' : 'NOT SET');
console.log('Supabase Key:', import.meta.env.VITE_SUPABASE_ANON_KEY ? 'SET' : 'NOT SET');
```

5. 如果所有都显示 "SET"，说明环境变量已正确配置

---

## 注意事项

1. **变量名前缀**: 所有变量必须以 `VITE_` 开头，这样 Vite 才能在前端访问
2. **大小写敏感**: 变量名区分大小写，确保完全匹配
3. **重新部署**: 更新环境变量后，必须重新部署才能生效
4. **不要提交**: 不要将 `.env.local` 文件提交到 Git（已配置 .gitignore）

---

## 快速检查清单

- [ ] `VITE_GEMINI_API_KEY` 已设置
- [ ] `VITE_SUPABASE_URL` 已设置
- [ ] `VITE_SUPABASE_ANON_KEY` 已设置
- [ ] 所有变量都勾选了所有环境（Production, Preview, Development）
- [ ] 已重新部署项目
- [ ] 已在浏览器中验证环境变量

