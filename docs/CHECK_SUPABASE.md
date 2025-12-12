# 🔍 检查 Supabase 连接和数据保存

## 📋 检查步骤

### 步骤 1: 检查 Vercel 环境变量

1. **登录 Vercel**
   - 访问: https://vercel.com
   - 进入项目 `Nihongo-Sensei-Translator`

2. **检查环境变量**
   - 点击 **Settings** → **Environment Variables**
   - 确认以下变量已设置：
     - `SUPABASE_URL` = `https://hogpxvwutshsqwesxbpn.supabase.co`
     - `SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - 确认两个变量都选择了所有环境（Production, Preview, Development）

3. **如果变量未设置或错误**
   - 添加或更新变量
   - 重新部署应用

---

### 步骤 2: 检查 Supabase 数据库表

1. **访问 Supabase Dashboard**
   - https://supabase.com/dashboard/project/hogpxvwutshsqwesxbpn

2. **检查表是否存在**
   - 点击左侧 **Table Editor**
   - 确认 `users` 表存在
   - 如果不存在，运行 SQL 脚本（见下方）

3. **检查表结构**
   - `users` 表应包含以下列：
     - `user_id` (TEXT, PRIMARY KEY)
     - `notebook` (JSONB)
     - `search_history` (JSONB)
     - `created_at` (TIMESTAMP)
     - `updated_at` (TIMESTAMP)

---

### 步骤 3: 检查 RLS 策略

1. **在 Supabase Dashboard**
   - 点击 **Authentication** → **Policies**
   - 选择 `users` 表

2. **确认策略存在**
   - 应该有一个策略允许所有操作
   - 如果不存在，运行以下 SQL：

```sql
CREATE POLICY "Allow all operations for authenticated users" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

---

### 步骤 4: 查看部署日志

1. **在 Vercel Dashboard**
   - 点击 **Deployments**
   - 选择最新部署
   - 点击 **"View Function Logs"** 或 **"View Build Logs"**

2. **查找 Supabase 相关日志**
   - 查找 `[Supabase]` 开头的日志
   - 检查是否有错误信息

---

### 步骤 5: 测试连接

1. **尝试登录**
   - 访问应用 URL
   - 输入用户名并登录

2. **查看日志**
   - 在 Vercel Function Logs 中查看
   - 应该看到：
     - `[Supabase] Initializing...`
     - `[Supabase] Client created successfully`
     - `[Supabase] getOrCreate called for userId: ...`
     - `[Supabase] User ... found/created`

3. **检查 Supabase 数据**
   - 在 Supabase Dashboard → Table Editor → `users`
   - 应该能看到新创建的用户

---

## 🐛 常见问题

### 问题 1: "Supabase credentials not found"

**原因**: 环境变量未设置

**解决方法**:
1. 在 Vercel 中设置 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY`
2. 重新部署应用

---

### 问题 2: "Error creating user" 或 "PGRST116"

**原因**: 表不存在或 RLS 策略问题

**解决方法**:
1. 运行 SQL 脚本创建表（见下方）
2. 检查 RLS 策略

---

### 问题 3: 登录成功但数据未保存

**原因**: Supabase 连接失败，但应用返回了空数据

**解决方法**:
1. 检查 Vercel 日志中的 Supabase 错误
2. 确认环境变量正确
3. 确认数据库表存在

---

## 📝 重新创建数据库表

如果表不存在或有问题，运行以下 SQL：

```sql
-- 删除旧表（如果存在）
DROP TABLE IF EXISTS users CASCADE;

-- 创建新表
CREATE TABLE users (
  user_id TEXT PRIMARY KEY,
  notebook JSONB DEFAULT '[]'::jsonb,
  search_history JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_user_id ON users(user_id);

-- 启用 RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- 创建策略
CREATE POLICY "Allow all operations for authenticated users" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- 创建更新时间触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

---

## ✅ 验证清单

- [ ] Vercel 环境变量已设置
- [ ] Supabase 数据库表存在
- [ ] RLS 策略已创建
- [ ] 重新部署了应用
- [ ] 尝试登录并查看日志
- [ ] 在 Supabase 中看到用户数据

---

## 📞 需要帮助？

如果问题仍然存在：
1. 查看 Vercel Function Logs 中的详细错误
2. 查看 Supabase Dashboard → Logs
3. 检查浏览器控制台错误

