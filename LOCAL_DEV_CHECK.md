# 🔍 本地开发环境检查清单

## ✅ 已检查的项目

### 1. 前端与后端连接 ✅

**API 基础 URL 配置** (`services/notebookAPI.ts`):
- ✅ 本地开发: `http://localhost:3002/api`
- ✅ 生产环境: `${window.location.origin}/api`
- ✅ 自动检测环境

**API 端点**:
- ✅ `POST /api/user` - 登录/创建用户
- ✅ `GET /api/notebook/:userId` - 获取笔记本
- ✅ `POST /api/notebook/:userId` - 添加笔记本项
- ✅ `DELETE /api/notebook/:userId/:id` - 删除笔记本项
- ✅ `GET /api/history/:userId` - 获取搜索历史
- ✅ `POST /api/history/:userId` - 同步搜索历史

### 2. localStorage 使用 ✅

**保存的数据**:
- ✅ `nihongo-user-id` - 用户ID
- ✅ `nihongo-username` - 用户名
- ✅ `nihongo-search-history` - 搜索历史（备份）

**使用位置**:
- ✅ 登录时保存用户信息
- ✅ 页面加载时恢复用户信息
- ✅ 搜索历史同步到 localStorage
- ✅ 登出时清除所有数据

### 3. 后端服务器配置 ✅

**服务器设置** (`server.js`):
- ✅ 端口: 3002
- ✅ CORS: 已配置，允许所有来源
- ✅ Express JSON 中间件: 已配置
- ✅ 请求日志: 已添加

**Supabase 集成**:
- ✅ 懒加载初始化
- ✅ 错误处理完善
- ✅ 即使 Supabase 失败，登录仍可工作

---

## 🚨 需要检查的问题

### 问题 1: 后端服务器是否在运行？

**检查方法**:
```bash
# 检查端口 3002 是否被占用
netstat -ano | findstr :3002
# 或者在 PowerShell
Get-NetTCPConnection -LocalPort 3002
```

**启动后端服务器**:
```bash
npm run dev:server
```

**预期输出**:
```
Server running on port 3002
Development mode: Backend API only
```

### 问题 2: 前端是否正确连接到后端？

**检查方法**:
1. 打开浏览器开发者工具 (F12)
2. 查看 Console 标签
3. 尝试登录
4. 查看是否有以下日志:
   - `[Frontend] Attempting to login with username: ...`
   - `[Frontend] API Base URL: http://localhost:3002/api`
   - `[Frontend] Response status: 200`
   - `[Frontend] Login successful: ...`

**如果看到错误**:
- `Failed to fetch` - 后端服务器未运行
- `404 Not Found` - API 路由错误
- `500 Internal Server Error` - 后端代码错误

### 问题 3: CORS 问题？

**检查方法**:
1. 打开浏览器开发者工具 (F12)
2. 查看 Network 标签
3. 尝试登录
4. 查看请求是否被阻止

**如果看到 CORS 错误**:
- 检查 `server.js` 中的 CORS 配置
- 确保 `origin: '*'` 或包含前端 URL

### 问题 4: localStorage 是否正常工作？

**检查方法**:
1. 打开浏览器开发者工具 (F12)
2. 查看 Application 标签
3. 展开 Local Storage
4. 查看是否有以下键:
   - `nihongo-user-id`
   - `nihongo-username`
   - `nihongo-search-history`

---

## 🔧 快速修复步骤

### 步骤 1: 确保后端服务器运行

```bash
# 终端 1
npm run dev:server
```

### 步骤 2: 确保前端服务器运行

```bash
# 终端 2
npm run dev
```

### 步骤 3: 测试连接

1. 打开浏览器: `http://localhost:3001`
2. 打开开发者工具 (F12)
3. 尝试登录
4. 查看控制台日志

### 步骤 4: 如果登录失败

1. **检查后端日志** - 查看终端 1 的输出
2. **检查前端日志** - 查看浏览器控制台
3. **检查网络请求** - 查看 Network 标签
4. **检查 localStorage** - 查看 Application 标签

---

## 📝 调试信息

### 前端日志格式:
```
[Frontend] Attempting to login with username: test
[Frontend] API Base URL: http://localhost:3002/api
[Frontend] Response status: 200
[Frontend] Login successful: { userId: 'test', username: 'test' }
```

### 后端日志格式:
```
[API] POST /api/user { body: { username: 'test' } }
[API] POST /api/user - Creating/getting user: test
[Supabase] getOrCreate called for userId: test
[API] User data retrieved successfully: { userId: 'test', hasNotebook: false, hasHistory: false }
```

---

## 🎯 常见问题解决

### 问题: "Failed to fetch"
**原因**: 后端服务器未运行
**解决**: 启动后端服务器 `npm run dev:server`

### 问题: "404 Not Found"
**原因**: API 路由错误
**解决**: 检查 `server.js` 中的路由配置

### 问题: "CORS error"
**原因**: CORS 配置问题
**解决**: 检查 `server.js` 中的 CORS 设置

### 问题: "500 Internal Server Error"
**原因**: 后端代码错误
**解决**: 查看后端终端日志，检查错误信息

### 问题: UI 样式丢失
**原因**: Tailwind CSS 未加载
**解决**: 确保 `index.tsx` 导入了 `index.css`

