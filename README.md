# LUMIÈRE — 完整安装指南

你的 Convex 项目：`yunshantree / my-store2`
Dashboard：https://dashboard.convex.dev/t/yunshantree/my-store2

---

## 第 1 步：解压并进入项目目录

把 `lumiere-convex.zip` 解压到桌面，例如解压后路径是：

```
C:\Users\Yunshan Jiang\Desktop\lumiere\
```

打开终端（PowerShell 或 CMD），进入该目录：

```bash
cd C:\Users\Yunshan Jiang\Desktop\lumiere
```

> ✅ 确认当前目录有 `package.json` 文件再继续

---

## 第 2 步：安装依赖

```bash
npm install
```

---

## 第 3 步：连接你已有的 Convex 项目

```bash
npx convex dev
```

- 浏览器会打开登录页面，用你的 Convex 账号登录
- 选择 **"existing project"（已有项目）**
- 选择 team `yunshantree`，项目选 `my-store2`
- 命令会自动在项目目录创建 `.env.local` 并写入 `VITE_CONVEX_URL`
- 保持这个终端运行（它会监听 convex/ 文件变化并自动部署）

---

## 第 4 步：配置 @convex-dev/auth 密钥

**新开一个终端**，同样进入项目目录，运行：

```bash
npx @convex-dev/auth
```

这会自动生成 `JWKS` 和 `JWT_PRIVATE_KEY` 并上传到你的 Convex 项目。

---

## 第 5 步：配置 Google OAuth（可选但推荐）

### 5a. 创建 Google OAuth 应用

1. 打开 https://console.cloud.google.com/
2. 创建新项目（或选现有项目）
3. 左侧菜单 → **APIs & Services** → **Credentials**
4. 点击 **+ CREATE CREDENTIALS** → **OAuth client ID**
5. Application type 选 **Web application**
6. 在 **Authorized redirect URIs** 填入：

```
https://your-deployment.convex.site/api/auth/callback/google
```

> 你的具体 URL 在：Convex Dashboard → my-store2 → Settings → URL & Deploy Key
> 找 **HTTP Actions URL**，格式类似 `https://xxx.convex.site`

7. 点击创建，复制 **Client ID** 和 **Client Secret**

### 5b. 将密钥添加到 Convex

在 Convex Dashboard → my-store2 → **Settings** → **Environment Variables** 中添加：

| Key | Value |
|-----|-------|
| `AUTH_GOOGLE_ID` | 你的 Google Client ID |
| `AUTH_GOOGLE_SECRET` | 你的 Google Client Secret |
| `SITE_URL` | `http://localhost:5173` |

---

## 第 6 步：启动前端

```bash
# 新终端（保持第 3 步的 npx convex dev 运行）
npm run dev
```

打开浏览器访问：**http://localhost:5173**

---

## 功能说明

| 功能 | 说明 |
|------|------|
| 邮箱注册/登录 | 完整的 email + password 流程 |
| Google 一键登录 | OAuth 2.0，需完成第 5 步 |
| 产品列表 | 首次加载自动初始化 6 款产品到 Convex 数据库 |
| 产品详情 | 含动态瓶子动画 |
| 留言评论 | 登录用户可评分 + 留言，数据实时同步 |

---

## 目录结构

```
lumiere/
├── convex/             ← Convex 后端（自动部署）
│   ├── schema.js       ← 数据库表结构
│   ├── auth.js         ← 认证配置
│   ├── http.js         ← OAuth 回调路由
│   └── lumiere.js      ← 所有 API
├── src/
│   ├── components/     ← Navbar, Bottle, Toast, AuthShell
│   ├── pages/          ← Home, Detail, Login, Register
│   ├── App.jsx         ← 根组件 + 路由
│   └── main.jsx        ← 入口
├── .env.local          ← 本地环境变量（步骤3自动生成）
├── package.json
└── vite.config.js
```

---

## 常见问题

**Q: `npx convex dev` 提示找不到 package.json**
A: 确保你在 `lumiere/` 目录内运行，不是在上级目录

**Q: Google 登录跳转后报错**
A: 检查 redirect URI 是否完全匹配，确保 `SITE_URL` 环境变量已设置

**Q: 产品不显示**
A: 打开 Convex Dashboard → Data，查看 `products` 表是否有数据；第一次加载会自动 seed
