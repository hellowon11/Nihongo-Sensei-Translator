# Vercel 部署准备脚本 (PowerShell)
# 这个脚本会帮助你准备部署到 Vercel

Write-Host "🚀 Vercel 部署准备脚本" -ForegroundColor Cyan
Write-Host "======================" -ForegroundColor Cyan
Write-Host ""

# 检查 Git 是否初始化
if (-not (Test-Path ".git")) {
    Write-Host "📦 初始化 Git 仓库..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git 仓库已初始化" -ForegroundColor Green
} else {
    Write-Host "✅ Git 仓库已存在" -ForegroundColor Green
}

# 检查是否有未提交的更改
$status = git status --porcelain
if ($status) {
    Write-Host ""
    Write-Host "📝 发现未提交的更改，正在添加..." -ForegroundColor Yellow
    git add .
    Write-Host "✅ 文件已添加到暂存区" -ForegroundColor Green
    Write-Host ""
    $commitMsg = Read-Host "请输入提交信息 (默认: Ready for Vercel deployment)"
    if ([string]::IsNullOrWhiteSpace($commitMsg)) {
        $commitMsg = "Ready for Vercel deployment"
    }
    git commit -m $commitMsg
    Write-Host "✅ 代码已提交" -ForegroundColor Green
} else {
    Write-Host "✅ 没有未提交的更改" -ForegroundColor Green
}

# 检查远程仓库
$remotes = git remote
if ($remotes -match "origin") {
    Write-Host "✅ 远程仓库已配置" -ForegroundColor Green
    Write-Host ""
    Write-Host "📤 推送到 GitHub..." -ForegroundColor Yellow
    git push -u origin main 2>$null
    if ($LASTEXITCODE -ne 0) {
        git push -u origin master
    }
    Write-Host "✅ 代码已推送到 GitHub" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️  未检测到远程仓库" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请按照以下步骤操作：" -ForegroundColor Cyan
    Write-Host "1. 访问 https://github.com/new 创建新仓库"
    Write-Host "2. 然后执行以下命令："
    Write-Host ""
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git" -ForegroundColor White
    Write-Host "   git branch -M main" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
    Write-Host ""
}

Write-Host ""
Write-Host "🎉 准备完成！" -ForegroundColor Green
Write-Host ""
Write-Host "下一步：" -ForegroundColor Cyan
Write-Host "1. 访问 https://vercel.com"
Write-Host "2. 使用 GitHub 登录"
Write-Host "3. 导入你的仓库"
Write-Host "4. 设置环境变量："
Write-Host "   - VITE_GEMINI_API_KEY = 你的 API Key" -ForegroundColor Yellow
Write-Host "   - NODE_ENV = production" -ForegroundColor Yellow
Write-Host "5. 点击 Deploy"
Write-Host ""
Write-Host "详细教程请查看: VERCEL_DEPLOY.md" -ForegroundColor Cyan

