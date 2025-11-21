# API Key 更新检查清单

## 当前最新 API Key
`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

---

## ✅ 代码中的 API Key（已检查）

### 1. services/geminiService.ts
- ✅ **状态**: 已更新
- **位置**: 第 11 行
- **值**: `AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

### 2. SimpleApp.tsx
- ✅ **状态**: 已更新
- **位置**: 第 3 行
- **值**: `AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

### 3. .env.local（本地开发）
- ✅ **状态**: 已更新
- **值**: `VITE_GEMINI_API_KEY=AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

### 4. vite.config.ts
- ✅ **状态**: 正常（FALLBACK_KEY 只是示例，不会使用）

---

## ⚠️ 需要手动检查的地方

### 1. Vercel 环境变量（最重要！）

**这是最可能的问题所在！**

#### 检查步骤：
1. 访问：https://vercel.com/dashboard
2. 进入项目 → **Settings** → **Environment Variables**
3. 找到 `VITE_GEMINI_API_KEY`
4. **确认值是否为**：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

#### 如果值不对：
1. 点击 **Edit**
2. 更新值为：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`
3. 确保勾选所有环境：
   - ✅ Production
   - ✅ Preview
   - ✅ Development
4. 点击 **Save**

#### 更新后必须重新部署：
1. 进入 **Deployments** 标签
2. 找到最新部署
3. 点击 **...** → **Redeploy**
4. 等待部署完成（1-2 分钟）

---

### 2. 浏览器缓存

即使代码已更新，浏览器可能缓存了旧版本。

#### 清除缓存：
- **Windows**: `Ctrl + Shift + R`
- **Mac**: `Cmd + Shift + R`

或者：
1. 打开浏览器设置
2. 清除浏览数据
3. 选择 "缓存的图片和文件"
4. 清除最近 1 小时的数据

---

### 3. 本地开发服务器

如果本地开发服务器正在运行，需要重启：

```bash
# 停止服务器（Ctrl+C）
# 然后重新启动
npm run dev
```

---

## 🔍 验证步骤

### 在浏览器中检查当前使用的 API Key

1. 打开网站：https://nihongo-sensei-translator.vercel.app
2. 按 `F12` 打开开发者工具
3. 切换到 **Console**（控制台）标签
4. 输入以下代码并按回车：
   ```javascript
   console.log('Current API Key:', import.meta.env.VITE_GEMINI_API_KEY);
   ```
5. 查看输出：
   - ✅ 如果显示：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o` → 说明已更新
   - ❌ 如果显示：`undefined` 或其他值 → 说明环境变量没有正确设置

### 检查网络请求

1. 在开发者工具中，切换到 **Network**（网络）标签
2. 尝试搜索一个单词
3. 找到对 `generativelanguage.googleapis.com` 的请求
4. 点击请求，查看 URL
5. 在 URL 中查找 `key=` 参数
6. 确认这个 key 是否为：`AIzaSyBSDfNgdxsRTSdwvfMsE-fN09LvhSv2v1o`

---

## 📋 完整检查清单

### 代码层面
- [x] `services/geminiService.ts` 已更新
- [x] `SimpleApp.tsx` 已更新
- [x] `.env.local` 已更新

### 部署层面
- [ ] **Vercel 环境变量已更新**（最重要！）
- [ ] **Vercel 已重新部署**
- [ ] 部署状态为 "Ready"（就绪）

### 浏览器层面
- [ ] 已清除浏览器缓存
- [ ] 已强制刷新页面（Ctrl+Shift+R）

### 验证
- [ ] 已在浏览器控制台检查 API Key
- [ ] 已在网络请求中确认 API Key
- [ ] 已测试搜索功能，确认不再有配额错误

---

## 🚨 如果还是不行

### 可能的原因：

1. **新的 API Key 本身也有配额限制**
   - 解决方案：创建另一个新的 API Key
   - 或者等待 24 小时配额重置

2. **环境变量名称错误**
   - 确认是 `VITE_GEMINI_API_KEY`（注意大小写和 `VITE_` 前缀）
   - 不是 `GEMINI_API_KEY` 或其他名称

3. **多个环境变量冲突**
   - 检查是否有多个 `VITE_GEMINI_API_KEY` 变量
   - 删除旧的，只保留一个

4. **部署没有成功**
   - 检查 Vercel Dashboard → Deployments → 查看最新部署的日志
   - 确认部署状态是 "Ready"（就绪）
   - 查看是否有构建错误

---

## 📞 需要帮助？

如果以上步骤都完成了，但还是有问题，请提供：
1. 浏览器控制台的错误信息（截图）
2. Vercel 部署日志（截图）
3. 网络请求的详细信息（截图）
4. 浏览器控制台显示的 API Key 值

