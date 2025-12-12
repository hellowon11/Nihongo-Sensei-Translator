# 📚 GitHub 部署详细教程

## ✅ 已完成步骤

- ✅ Git 仓库已初始化
- ✅ 所有文件已添加到 Git
- ✅ 代码已提交

---

## 📋 下一步：在 GitHub 创建仓库并推送

### 步骤 1: 在 GitHub 创建新仓库

1. **访问 GitHub**
   - 打开浏览器，访问：https://github.com/new
   - 如果没有账号，先注册：https://github.com/signup

2. **填写仓库信息**
   - **Repository name**: `nihongo-sensei-translator`（或你喜欢的名字）
   - **Description**: `AI Japanese Learning App - Powered by Google Gemini`
   - **Visibility**: 
     - 选择 **Public**（公开，任何人都能看到）
     - 或 **Private**（私有，只有你能看到）
   - **重要**: 
     - ❌ **不要**勾选 "Add a README file"
     - ❌ **不要**勾选 "Add .gitignore"
     - ❌ **不要**勾选 "Choose a license"
   - （因为我们已经有了这些文件）

3. **创建仓库**
   - 点击绿色的 **"Create repository"** 按钮

---

### 步骤 2: 连接本地仓库到 GitHub

创建仓库后，GitHub 会显示一个页面，上面有命令。**但不要直接复制**，按照下面的步骤操作：

#### 方式 A: 使用 HTTPS（推荐，最简单）

1. **复制仓库 URL**
   - 在 GitHub 仓库页面，点击绿色的 **"Code"** 按钮
   - 选择 **HTTPS** 标签
   - 复制显示的 URL，类似：`https://github.com/YOUR_USERNAME/nihongo-sensei-translator.git`

2. **在终端执行以下命令**（替换 YOUR_USERNAME 和 REPO_NAME）：

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 设置主分支为 main
git branch -M main

# 推送代码到 GitHub
git push -u origin main
```

**示例**（如果你的用户名是 `john`，仓库名是 `nihongo-sensei-translator`）：
```bash
git remote add origin https://github.com/john/nihongo-sensei-translator.git
git branch -M main
git push -u origin main
```

#### 方式 B: 使用 SSH（如果你配置了 SSH key）

```bash
git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

---

### 步骤 3: 输入 GitHub 凭证

推送时，GitHub 可能会要求你登录：

- **如果使用 HTTPS**:
  - 用户名：你的 GitHub 用户名
  - 密码：使用 **Personal Access Token**（不是 GitHub 密码）
    - 如何创建 Token: https://github.com/settings/tokens
    - 选择 "Generate new token (classic)"
    - 勾选 `repo` 权限
    - 复制生成的 token 作为密码

- **如果使用 SSH**:
  - 需要先配置 SSH key
  - 教程: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

### 步骤 4: 验证推送成功

推送成功后：

1. **刷新 GitHub 仓库页面**
   - 你应该能看到所有文件
   - 包括 `App.tsx`, `package.json`, `README.md` 等

2. **检查文件**
   - 点击任意文件，确认内容正确
   - 确认 `.env` 文件**不在**仓库中（在 `.gitignore` 中）

---

## 🎯 完整命令总结

在项目目录执行以下命令（**替换 YOUR_USERNAME 和 REPO_NAME**）：

```bash
# 1. 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 2. 设置主分支
git branch -M main

# 3. 推送代码
git push -u origin main
```

---

## 🔍 检查当前状态

如果你想检查当前 Git 状态，可以使用：

```bash
# 查看远程仓库
git remote -v

# 查看提交历史
git log --oneline

# 查看当前状态
git status
```

---

## ⚠️ 常见问题

### 问题 1: "remote origin already exists"

**解决方法**:
```bash
# 删除现有的远程仓库
git remote remove origin

# 重新添加
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### 问题 2: "Authentication failed"

**解决方法**:
- 确保使用 Personal Access Token 而不是密码
- 或者配置 SSH key

### 问题 3: "Permission denied"

**解决方法**:
- 检查仓库名称是否正确
- 确保你有该仓库的写入权限
- 检查是否使用了正确的用户名

---

## ✅ 推送成功后

推送成功后，你就可以：

1. ✅ 在 GitHub 上查看代码
2. ✅ 继续推送到 Vercel 部署
3. ✅ 与其他人协作
4. ✅ 版本控制你的代码

---

## 📝 下一步

推送成功后，查看：
- [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md) - 部署到 Vercel 的详细教程
- [VERCEL_QUICK_START.md](VERCEL_QUICK_START.md) - 快速部署指南

---

## 🆘 需要帮助？

如果遇到问题：
1. 检查错误信息
2. 确认仓库 URL 正确
3. 确认 GitHub 凭证正确
4. 查看 GitHub 文档: https://docs.github.com

