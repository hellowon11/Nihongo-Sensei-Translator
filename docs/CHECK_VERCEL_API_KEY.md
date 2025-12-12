# 检查 Vercel API Key 配置

## 问题
代码中已经是最新的 API Key，但网站还是显示 "API quota exceeded"。

## 可能的原因

1. **Vercel 环境变量没有更新**（最可能）
2. **新的 API Key 本身也有配额限制**
3. **需要重新部署才能生效**
4. **浏览器缓存了旧版本**

---

## 解决步骤

### 步骤 1: 确认 Vercel 环境变量已更新

1. **访问 Vercel Dashboard**
   - 打开：https://vercel.com/dashboard
   - 登录你的账号

2. **进入项目设置**
   - 找到项目：**Nihongo-Sensei-Translator**
   - 点击项目名称
   - 点击顶部菜单 **Settings**（设置）
   - 点击左侧菜单 **Environment Variables**（环境变量）

3. **检查 API Key**
   - 找到 `VITE_GEMINI_API_KEY`
   - 点击 **Edit**（编辑）
   - **确认值是否为**：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`
   - 如果不是，更新为这个值
   - 确保所有环境都勾选：
     - ✅ Production
     - ✅ Preview
     - ✅ Development
   - 点击 **Save**（保存）

### 步骤 2: 重新部署项目

**重要**：更新环境变量后，必须重新部署！

#### 方式 1: 在 Vercel Dashboard 重新部署
1. 在项目页面，点击 **Deployments**（部署）标签
2. 找到最新的部署记录
3. 点击右侧的 **...** 菜单
4. 选择 **Redeploy**（重新部署）
5. 确认重新部署
6. 等待部署完成（通常 1-2 分钟）

#### 方式 2: 推送代码触发自动部署
```bash
git commit --allow-empty -m "Trigger redeploy for API key update"
git push origin main
```

### 步骤 3: 清除浏览器缓存

1. **强制刷新页面**
   - Windows: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

2. **或者清除浏览器缓存**
   - Chrome: 设置 → 隐私和安全 → 清除浏览数据
   - 选择 "缓存的图片和文件"
   - 清除最近 1 小时的数据

### 步骤 4: 验证 API Key 是否有效

测试这个 API Key 是否真的有效：

1. **打开浏览器开发者工具**（F12）
2. **切换到 Console（控制台）标签**
3. **在网站上尝试搜索一个单词**
4. **查看控制台输出**，应该能看到：
   - API 请求的详细信息
   - 如果 API Key 无效，会显示具体的错误信息

### 步骤 5: 检查 API Key 配额

如果这个新的 API Key 本身也有配额问题：

1. **访问 Google Cloud Console**
   - https://console.cloud.google.com/
   - 登录你的 Google 账号

2. **检查配额使用情况**
   - 选择你的项目
   - 导航到 **APIs & Services** → **Quotas**
   - 搜索 "Generative Language API"
   - 查看当前使用量和限制

3. **如果配额已用完**
   - 等待 24 小时配额重置
   - 或者创建另一个新的 API Key

---

## 调试步骤

### 在浏览器控制台检查当前使用的 API Key

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）标签
4. 输入以下代码并按回车：
   ```javascript
   console.log('Current API Key:', import.meta.env.VITE_GEMINI_API_KEY || 'NOT SET');
   ```
5. 查看输出：
   - 如果显示 `NOT SET`，说明环境变量没有正确设置
   - 如果显示的是旧的 API Key，说明需要重新部署
   - 如果显示的是新的 API Key，但还有错误，可能是 Key 本身的问题

### 检查网络请求

1. 在开发者工具中，切换到 **Network**（网络）标签
2. 尝试搜索一个单词
3. 找到对 `generativelanguage.googleapis.com` 的请求
4. 点击请求，查看 **Headers**（请求头）
5. 在 URL 中查找 `key=` 参数
6. 确认这个 key 是否是最新的：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

---

## 快速检查清单

- [ ] 已访问 Vercel Dashboard
- [ ] 已检查 `VITE_GEMINI_API_KEY` 环境变量
- [ ] 已确认值为：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`
- [ ] 已勾选所有环境（Production, Preview, Development）
- [ ] 已保存更改
- [ ] 已重新部署项目
- [ ] 已清除浏览器缓存
- [ ] 已测试网站，查看是否还有错误
- [ ] 已检查浏览器控制台，确认使用的 API Key

---

## 如果还是不行

### 可能的原因和解决方案

1. **新的 API Key 也有配额限制**
   - 解决方案：创建另一个新的 API Key
   - 或者等待配额重置

2. **环境变量名称错误**
   - 确认是 `VITE_GEMINI_API_KEY`（注意大小写和 `VITE_` 前缀）

3. **部署没有成功**
   - 检查 Vercel Dashboard → Deployments → 查看最新部署的日志
   - 确认部署状态是 "Ready"（就绪）

4. **多个环境变量冲突**
   - 检查是否有多个 `VITE_GEMINI_API_KEY` 变量
   - 删除旧的，只保留一个

---

## 联系支持

如果以上步骤都完成了，但还是有问题，请提供：
1. 浏览器控制台的错误信息
2. Vercel 部署日志
3. 网络请求的详细信息

