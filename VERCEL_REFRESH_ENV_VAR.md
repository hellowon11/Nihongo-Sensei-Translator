# 🔄 在 Vercel 中删除并重新添加环境变量

## 📋 完整步骤指南

### 步骤 1：访问 Vercel Dashboard

1. 打开浏览器，访问：**https://vercel.com/dashboard**
2. 登录你的账号

---

### 步骤 2：选择项目

1. 在项目列表中，找到并点击：**Nihongo-Sensei-Translator**

---

### 步骤 3：进入环境变量设置

1. 点击顶部菜单的 **Settings**（设置）
2. 在左侧菜单中，点击 **Environment Variables**（环境变量）

---

### 步骤 4：删除旧的 `VITE_GEMINI_API_KEY`

1. 在环境变量列表中，找到 `VITE_GEMINI_API_KEY`
2. 点击该变量右侧的 **Delete**（删除）按钮
3. 确认删除（如果弹出确认对话框）

**⚠️ 重要**：只删除 `VITE_GEMINI_API_KEY`，**不要删除**：
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

### 步骤 5：重新添加 `VITE_GEMINI_API_KEY`

1. 点击页面右上角的 **Add New**（添加新变量）按钮

2. 填写以下信息：

   **Key（变量名）**：
   ```
   VITE_GEMINI_API_KEY
   ```
   ⚠️ **注意**：必须完全一致，包括大小写和 `VITE_` 前缀

   **Value（值）**：
   ```
   AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
   ```
   ⚠️ **注意**：复制粘贴时不要有多余的空格

   **Environment（环境）**：
   - ✅ 勾选 **Production**
   - ✅ 勾选 **Preview**
   - ✅ 勾选 **Development**

3. 点击 **Save**（保存）

---

### 步骤 6：验证变量已添加

1. 确认在环境变量列表中能看到 `VITE_GEMINI_API_KEY`
2. 确认值显示为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
3. 确认所有环境都已勾选

---

### 步骤 7：重新部署项目

**方法 A：通过 Deployments 页面**

1. 点击顶部菜单的 **Deployments**（部署）
2. 找到最新的部署记录（最上面的）
3. 点击该部署右侧的 **...**（三个点）菜单
4. 选择 **Redeploy**（重新部署）
5. 确认重新部署

**方法 B：通过 Git 推送触发**

1. 在本地项目中进行一个小的更改（例如修改 README）
2. 提交并推送：
   ```bash
   git add .
   git commit -m "Trigger redeploy"
   git push origin main
   ```
3. Vercel 会自动检测到推送并重新部署

---

### 步骤 8：等待部署完成

1. 在 **Deployments** 页面，等待最新部署状态变为 **Ready**（绿色）
2. 通常需要 1-3 分钟

---

### 步骤 9：验证环境变量是否生效

1. 打开网站：**https://nihongo-sensei-translator.vercel.app**
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）标签
4. 尝试搜索一个单词（例如：こんにちは）
5. 查看控制台输出

#### ✅ 应该看到：
```
[Gemini Service] API Key loaded: AIzaSyAK5...6Dik
```

#### ❌ 如果还是看到：
```
[Gemini Service] ⚠️ API Key NOT FOUND in environment variables!
```
→ 说明环境变量仍未生效，请检查：
- 变量名是否正确（`VITE_GEMINI_API_KEY`）
- 是否勾选了所有环境
- 是否已重新部署

---

## 🔍 检查清单

完成以下所有步骤：

- [ ] 已访问 Vercel Dashboard
- [ ] 已选择项目 Nihongo-Sensei-Translator
- [ ] 已进入 Settings → Environment Variables
- [ ] 已删除旧的 `VITE_GEMINI_API_KEY`
- [ ] 已重新添加 `VITE_GEMINI_API_KEY`，值为：`AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`
- [ ] 已勾选所有环境（Production, Preview, Development）
- [ ] 已保存
- [ ] 已重新部署项目
- [ ] 已等待部署完成
- [ ] 已在浏览器控制台验证环境变量是否生效

---

## 🆘 如果还是不行

如果删除并重新添加后还是不行，请尝试：

### 1. 清除 Vercel 构建缓存

1. 进入 **Settings** → **General**
2. 找到 **Clear Build Cache**（清除构建缓存）
3. 点击清除
4. 重新部署

### 2. 检查是否有多个同名变量

1. 在环境变量列表中，搜索 `VITE_GEMINI_API_KEY`
2. 如果找到多个，删除所有旧的，只保留一个最新的

### 3. 检查变量名拼写

确保变量名完全正确：
- ✅ `VITE_GEMINI_API_KEY`（正确）
- ❌ `VITE_GEMINI_APIKEY`（错误，缺少下划线）
- ❌ `GEMINI_API_KEY`（错误，缺少 VITE_ 前缀）
- ❌ `vite_gemini_api_key`（错误，应该是大写）

---

## 📸 截图参考

如果需要，我可以帮你检查：
1. Vercel 环境变量页面的截图（隐藏实际 Key 值）
2. 浏览器控制台的输出截图

完成以上步骤后，告诉我结果！

