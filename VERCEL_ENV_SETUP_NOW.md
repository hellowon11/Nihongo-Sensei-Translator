# ⚡ 立即在 Vercel 设置 Supabase 环境变量

## 🚨 重要：必须设置环境变量才能登录！

如果登录失败，很可能是因为 Supabase 环境变量没有在 Vercel 中设置。

---

## 📋 快速设置步骤

### 步骤 1: 登录 Vercel

1. 访问: https://vercel.com
2. 登录你的账号

### 步骤 2: 进入项目设置

1. 找到项目: **Nihongo-Sensei-Translator**
2. 点击项目名称进入项目页面
3. 点击顶部菜单的 **"Settings"** 标签
4. 在左侧菜单点击 **"Environment Variables"**

### 步骤 3: 添加第一个环境变量

1. 在 "Key" 输入框填写：
   ```
   SUPABASE_URL
   ```

2. 在 "Value" 输入框填写：
   ```
   https://hogpxvwutshsqwesxbpn.supabase.co
   ```

3. 在 "Environment" 部分，**全选**：
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. 点击 **"Add"** 按钮

### 步骤 4: 添加第二个环境变量

1. 在 "Key" 输入框填写：
   ```
   SUPABASE_ANON_KEY
   ```

2. 在 "Value" 输入框填写：
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZ3B4dnd1dHNoc3F3ZXN4YnBuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MTM2NTIsImV4cCI6MjA3OTI4OTY1Mn0.HNkme5iPMotpQwO-X1nSHugMaPk-o5UF9Fw_qF8Ys_E
   ```

3. 在 "Environment" 部分，**全选**：
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. 点击 **"Add"** 按钮

### 步骤 5: 重新部署（重要！）

环境变量添加后，**必须重新部署**才能生效：

1. 点击顶部菜单的 **"Deployments"** 标签
2. 找到最新的部署（最上面的那个）
3. 点击右侧的 **"..."** 菜单（三个点）
4. 选择 **"Redeploy"**
5. 在弹出窗口中点击 **"Redeploy"** 确认
6. 等待部署完成（1-3 分钟）

---

## ✅ 验证设置

部署完成后：

1. **查看部署日志**
   - 在 "Deployments" → 选择最新部署 → "Function Logs"
   - 应该能看到：
     - `[Supabase] Initializing...`
     - `[Supabase] Client created successfully`

2. **测试登录**
   - 访问你的 Vercel URL
   - 输入用户名
   - 点击 "Continue"
   - 应该可以成功登录

3. **检查 Supabase 数据**
   - 访问: https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn
   - 点击 "Table Editor" → "users"
   - 应该能看到新创建的用户

---

## 📝 环境变量总结

| 变量名 | 值 | 环境 |
|--------|-----|------|
| `SUPABASE_URL` | `https://hogpxvwutshsqwesxbpn.supabase.co` | 全选 |
| `SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | 全选 |

---

## ⚠️ 重要提示

1. **必须重新部署**: 添加环境变量后，必须重新部署才能生效
2. **检查所有环境**: 确保 Production, Preview, Development 都勾选了
3. **变量名正确**: 确保拼写正确（`SUPABASE_URL`, `SUPABASE_ANON_KEY`）
4. **值完整**: 确保完整复制了 URL 和 Key，没有多余空格

---

## 🔍 如果还是不行

1. **检查 Vercel 日志**
   - Deployments → 最新部署 → Function Logs
   - 查看是否有 `[Supabase]` 相关的错误

2. **检查 Supabase 表**
   - 确认 `users` 表已创建
   - 确认 RLS 策略已设置

3. **清除浏览器缓存**
   - 清除缓存后重试

---

## 📞 需要帮助？

如果设置后还是不行，告诉我：
1. Vercel 日志中的错误信息
2. 浏览器控制台的错误信息
3. Supabase Dashboard 中是否看到用户数据

