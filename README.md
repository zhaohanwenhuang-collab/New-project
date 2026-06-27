# AI影视制作公司官网

一个可直接运行和部署的 Next.js 15 全栈官网项目，包含电影级深色视觉首页、作品案例、项目详情页、关于我们、联系我们、SEO、Prisma/PostgreSQL 数据库和 NextAuth CMS 后台。

## 技术栈

- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS + shadcn/ui 风格基础组件
- Framer Motion 动效
- Prisma + PostgreSQL
- NextAuth Credentials 登录
- Server Components、ISR、动态 Metadata、Sitemap、Robots

## 快速开始

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env
```

修改 `.env` 中的 `DATABASE_URL`、`AUTH_SECRET`、`ADMIN_EMAIL`、`ADMIN_PASSWORD`。

3. 初始化数据库并导入示例数据

```bash
npm run prisma:migrate -- --name init
npm run prisma:seed
```

4. 启动开发环境

```bash
npm run dev
```

访问：

- 官网：首页 `http://localhost:3000`
- 后台：`http://localhost:3000/admin`
- 默认账号：`.env` 中的 `ADMIN_EMAIL`
- 默认密码：`.env` 中的 `ADMIN_PASSWORD`

## 主要目录

```text
app/
  (site)/              官网页面
  (admin)/admin/       CMS后台
  (auth)/admin/login/  后台登录页
  api/                 Auth与上传接口
components/
  site/                官网组件
  admin/               后台组件
  ui/                  shadcn/ui风格基础组件
lib/
  actions/             Server Actions
  prisma.ts            Prisma客户端
  projects.ts          项目查询
prisma/
  schema.prisma        数据库Schema
  seed.ts              示例数据与管理员账号
public/uploads/        本地上传目录
```

## CMS 功能

- 管理员登录
- 项目列表
- 新建项目
- 编辑项目
- 删除项目
- 发布 / 草稿切换
- 图片上传
- 视频上传

项目字段与需求一致：

```ts
{
  id: string;
  title: string;
  slug: string;
  poster: string;
  video: string;
  description: string;
  content: string;
  category: string;
  publishDate: string;
  gallery: string[];
  director: string;
  producer: string;
  aiTools: string;
  duration: string;
}
```

## Cloudflare 部署说明

项目已适配 Cloudflare Workers + OpenNext。数据库使用 PostgreSQL，文件上传使用 Cloudflare R2。

### 1. 准备数据库

在 Supabase、Neon 或 Railway 创建 PostgreSQL 数据库，拿到连接字符串：

```env
DATABASE_URL="postgresql://用户名:密码@主机:5432/数据库名?schema=public"
```

Cloudflare 不能访问你电脑上的 `localhost` 数据库，必须使用线上数据库。

### 2. 准备 R2

在 Cloudflare 创建 R2 bucket：

```text
ai-film-studio-uploads
```

并在 Workers/Pages 设置中绑定：

```text
Binding name: UPLOADS
Bucket: ai-film-studio-uploads
```

如果要让上传后的图片和视频可公开访问，请给 R2 配置自定义域名，并把域名填到：

```env
R2_PUBLIC_URL="https://你的R2公开域名"
```

### 3. Cloudflare 环境变量

在 Cloudflare 项目设置里添加：

```env
DATABASE_URL="你的线上PostgreSQL连接字符串"
AUTH_SECRET="一串随机密钥"
AUTH_URL="https://你的Cloudflare域名"
NEXT_PUBLIC_SITE_URL="https://你的Cloudflare域名"
ADMIN_EMAIL="你的管理员邮箱"
ADMIN_PASSWORD="你的管理员密码"
R2_PUBLIC_URL="https://你的R2公开域名"
```

生成 `AUTH_SECRET`：

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Cloudflare 构建设置

Build command：

```bash
pnpm exec prisma migrate deploy && pnpm run cf:build
```

Deploy command 如果使用 Wrangler：

```bash
pnpm run cf:deploy
```

本仓库包含：

```text
wrangler.toml
open-next.config.ts
```

### 5. 初始化管理员

首次部署后，在本地或 Cloudflare CI 中执行一次：

```bash
pnpm run prisma:seed
```

这会创建管理员账号和示例项目。账号密码来自 `ADMIN_EMAIL` 和 `ADMIN_PASSWORD`。

## Vercel 部署说明

如果不使用 Cloudflare，也可以部署到 Vercel，并使用 Neon、Supabase、Railway 或自建 PostgreSQL。

## 性能与SEO

- 首页使用视频 `poster` 与 `preload="metadata"` 优化首屏加载。
- 项目图片使用 `next/image` 懒加载与响应式尺寸。
- 项目详情页使用动态 `generateMetadata` 输出 Meta、Open Graph、Twitter Card。
- `app/sitemap.ts` 自动生成站点地图。
- `app/robots.ts` 禁止搜索引擎抓取 CMS 后台。
- 首页与项目页启用 ISR：`revalidate = 120`。

## 生产建议

- 将 `/api/upload` 替换为 S3、OSS、R2 等对象存储。
- 给联系表单接入邮件服务、CRM 或数据库。
- 使用正式宣传片、作品海报、OG图和微信二维码。
- 为后台增加角色权限、审计日志和上传文件大小限制。
