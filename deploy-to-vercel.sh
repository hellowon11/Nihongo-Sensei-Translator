#!/bin/bash

# Vercel 部署准备脚本
# 这个脚本会帮助你准备部署到 Vercel

echo "🚀 Vercel 部署准备脚本"
echo "======================"
echo ""

# 检查 Git 是否初始化
if [ ! -d ".git" ]; then
    echo "📦 初始化 Git 仓库..."
    git init
    echo "✅ Git 仓库已初始化"
else
    echo "✅ Git 仓库已存在"
fi

# 检查是否有未提交的更改
if [ -n "$(git status --porcelain)" ]; then
    echo ""
    echo "📝 发现未提交的更改，正在添加..."
    git add .
    echo "✅ 文件已添加到暂存区"
    echo ""
    read -p "请输入提交信息 (默认: Ready for Vercel deployment): " commit_msg
    commit_msg=${commit_msg:-"Ready for Vercel deployment"}
    git commit -m "$commit_msg"
    echo "✅ 代码已提交"
else
    echo "✅ 没有未提交的更改"
fi

# 检查远程仓库
if git remote | grep -q "origin"; then
    echo "✅ 远程仓库已配置"
    echo ""
    echo "📤 推送到 GitHub..."
    git push -u origin main || git push -u origin master
    echo "✅ 代码已推送到 GitHub"
else
    echo ""
    echo "⚠️  未检测到远程仓库"
    echo ""
    echo "请按照以下步骤操作："
    echo "1. 访问 https://github.com/new 创建新仓库"
    echo "2. 然后执行以下命令："
    echo ""
    echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
fi

echo ""
echo "🎉 准备完成！"
echo ""
echo "下一步："
echo "1. 访问 https://vercel.com"
echo "2. 使用 GitHub 登录"
echo "3. 导入你的仓库"
echo "4. 设置环境变量："
echo "   - VITE_GEMINI_API_KEY = 你的 API Key"
echo "   - NODE_ENV = production"
echo "5. 点击 Deploy"
echo ""
echo "详细教程请查看: VERCEL_DEPLOY.md"

