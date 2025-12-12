# 🚀 现在在 Vercel 中设置环境变量

## ✅ 你的 API Key

```
AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
```

格式正确！现在按照以下步骤在 Vercel 中设置：

---

## 📝 在 Vercel 中设置的步骤

### 步骤 1: 登录 Vercel

1. 访问: https://vercel.com
2. 使用 GitHub 账号登录（点击 "Continue with GitHub"）

### 步骤 2: 进入项目设置

1. 在 Dashboard 中找到项目: **Nihongo-Sensei-Translator**
2. 点击项目名称进入项目页面
3. 点击顶部菜单的 **"Settings"** 标签
4. 在左侧菜单点击 **"Environment Variables"**

### 步骤 3: 添加第一个环境变量

1. 在 "Environment Variables" 页面，找到输入框
2. 填写：
   ```
   Key: VITE_GEMINI_API_KEY
   Value: AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
   ```
3. 在 "Environment" 部分，勾选：
   - ✅ Production
   - ✅ Preview
   - ✅ Development
4. 点击 **"Add"** 或 **"Save"** 按钮

### 步骤 4: 添加第二个环境变量

1. 再次填写：
   ```
   Key: NODE_ENV
   Value: production
   ```
2. 在 "Environment" 部分，勾选：
   - ✅ Production
   - ✅ Preview
   - ✅ Development
3. 点击 **"Add"** 或 **"Save"** 按钮

### 步骤 5: 重新部署

环境变量添加后，必须重新部署才能生效：

1. 点击顶部菜单的 **"Deployments"** 标签
2. 找到最新的部署（最上面的那个）
3. 点击右侧的 **"..."** 菜单（三个点）
4. 选择 **"Redeploy"**
5. 在弹出窗口中点击 **"Redeploy"** 确认

---

## ✅ 验证设置

部署完成后（通常需要 1-3 分钟）：

1. **查看部署状态**
   - 在 "Deployments" 页面
   - 确认最新部署显示 "Ready"（绿色）

2. **测试应用**
   - 点击部署的 URL（例如：`https://nihongo-sensei-translator.vercel.app`）
   - 尝试搜索一个日语单词（例如：`こんにちは`）
   - 如果功能正常，说明配置成功！

---

## 📋 环境变量检查清单

- [ ] `VITE_GEMINI_API_KEY` 已添加
- [ ] `NODE_ENV` 已添加
- [ ] 两个变量都选择了所有环境（Production, Preview, Development）
- [ ] 已重新部署应用
- [ ] 应用功能正常

---

## 🎯 快速参考

### 变量 1
```
Key: VITE_GEMINI_API_KEY
Value: AIzaSyAK5btZ9I_06Ipd7IX5BwBs1wdTBbY6Dik
环境: Production, Preview, Development (全选)
```

### 变量 2
```
Key: NODE_ENV
Value: production
环境: Production, Preview, Development (全选)
```

---

## ⚠️ 重要提示

1. **必须重新部署**: 添加环境变量后，必须重新部署才能生效
2. **检查所有环境**: 确保 Production, Preview, Development 都勾选了
3. **变量名正确**: 确保 `VITE_GEMINI_API_KEY` 拼写正确（注意大小写）

---

## 🆘 如果遇到问题

### 问题: 部署失败

**检查**:
- 环境变量是否正确添加
- 变量名是否正确（`VITE_GEMINI_API_KEY`）
- 是否重新部署了

### 问题: API 调用失败

**检查**:
- API Key 是否正确
- API Key 是否有效（在 Google AI Studio 检查）
- 是否重新部署了应用

---

## 🎉 完成！

设置完成后，你的应用就可以正常使用了！

每次你推送代码到 GitHub，Vercel 会自动重新部署。

