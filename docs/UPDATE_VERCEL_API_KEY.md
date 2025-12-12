# 更新 Vercel 上的 Google API Key

## 问题
代码中已经更新了新的 API Key，但 Vercel 部署的网站还在使用旧的环境变量。

## 解决方案：更新 Vercel 环境变量

### 步骤 1: 访问 Vercel Dashboard
1. 打开浏览器，访问：https://vercel.com/dashboard
2. 登录你的账号
3. 找到项目：**Nihongo-Sensei-Translator**（或你的项目名称）

### 步骤 2: 进入项目设置
1. 点击项目名称进入项目页面
2. 点击顶部菜单的 **Settings**（设置）
3. 在左侧菜单中点击 **Environment Variables**（环境变量）

### 步骤 3: 更新 API Key
1. 找到 `VITE_GEMINI_API_KEY` 这个变量
2. 点击右侧的 **Edit**（编辑）或 **...** 菜单 → **Edit**
3. 将 **Value**（值）更新为：
   ```
   AIzaSyAPfKCUt8oDMeE1V5RumNqlUGFyccHnObM
   ```
4. 确保所有环境都勾选：
   - ✅ Production（生产环境）
   - ✅ Preview（预览环境）
   - ✅ Development（开发环境）
5. 点击 **Save**（保存）

### 步骤 4: 重新部署
**重要**：更新环境变量后，必须重新部署才能生效！

有两种方式：

#### 方式 1: 通过 Vercel Dashboard 重新部署
1. 在项目页面，点击 **Deployments**（部署）标签
2. 找到最新的部署记录
3. 点击右侧的 **...** 菜单
4. 选择 **Redeploy**（重新部署）
5. 确认重新部署

#### 方式 2: 推送一个空提交触发自动部署
```bash
git commit --allow-empty -m "Trigger redeploy for new API key"
git push origin main
```

### 步骤 5: 验证
1. 等待部署完成（通常 1-2 分钟）
2. 访问你的网站：https://nihongo-sensei-translator.vercel.app
3. 尝试搜索一个单词
4. 如果不再显示 "API quota exceeded" 错误，说明更新成功！

---

## 快速检查清单

- [ ] 已访问 Vercel Dashboard
- [ ] 已找到项目设置 → Environment Variables
- [ ] 已更新 `VITE_GEMINI_API_KEY` 为新值：`AIzaSyAPfKCUt8oDMeE1V5RumNqlUGFyccHnObM`
- [ ] 已勾选所有环境（Production, Preview, Development）
- [ ] 已保存更改
- [ ] 已重新部署项目
- [ ] 已测试网站，确认不再有 API quota 错误

---

## 如果还是不行

1. **清除浏览器缓存**：按 `Ctrl+Shift+R`（Windows）或 `Cmd+Shift+R`（Mac）强制刷新
2. **检查环境变量名称**：确保是 `VITE_GEMINI_API_KEY`（注意大小写和 `VITE_` 前缀）
3. **检查部署日志**：在 Vercel Dashboard → Deployments → 点击最新部署 → Logs，查看是否有错误
4. **等待几分钟**：有时环境变量更新需要一点时间才能生效

---

## 新 API Key 信息

- **新 Key**: `AIzaSyAPfKCUt8oDMeE1V5RumNqlUGFyccHnObM`
- **旧 Key**: `AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik`（已过期/配额用完）

