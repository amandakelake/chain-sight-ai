# ChainSight AI Backend

ChainSight AI 面向链上交易者与研究员，提供实时监控、AI 解读与风险预警。本仓库为后端服务，采用 **NestJS 11 + Drizzle ORM + PostgreSQL** 技术栈，可在单体架构基础上逐步演进为模块化微服务。

## 技术栈与结构

- **框架**：NestJS（依赖 `@nestjs/config` 统一管理环境变量）
- **ORM**：Drizzle ORM，配合 `drizzle-kit` 进行类型安全迁移
- **数据库**：PostgreSQL 16，通过 `docker-compose.yml` 本地启动
- **包管理**：pnpm（Node.js ≥ 18）

主要目录：

- `docs/PRD.md`：产品阶段目标与功能优先级
- `src/config`：环境变量及数据库配置（`registerAs` 形式）
- `src/database`：Drizzle Service、Schema 定义与全局模块
- `docker-compose.yml`：Postgres 开发容器
- `.env.example`：环境变量模板

## 快速开始

```
# 1. 基于模板创建环境变量
cp .env.example .env

# 2. 启动 PostgreSQL（后台运行）
docker compose up -d postgres

# 3. 安装依赖（首次需联网）
pnpm install

# 4. 生成并执行迁移
pnpm run db:generate
pnpm run db:migrate

# 5. 启动本地服务
pnpm run start:dev
```

> 若当前开发环境无法访问公网，请在可联网的机器上执行 `pnpm install` 并将 `node_modules` 或 pnpm store 迁移到本地。

## 常用脚本

- `pnpm run db:generate`：根据 `src/database/schema` 生成 SQL 迁移
- `pnpm run db:migrate`：执行迁移到最新版本
- `pnpm run db:studio`：开启 Drizzle Studio 调试数据库
- `pnpm run start:dev`：热重载模式运行 Nest 应用
- `pnpm run test`：运行单元测试

## 数据库配置

`.env.example` 已提供默认连接信息：

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=chainsight
DB_PASSWORD=chainsight
DB_NAME=chainsight
DATABASE_URL=postgresql://chainsight:chainsight@localhost:5432/chainsight
```

- `DrizzleService` 使用 `DB_*` 配置初始化 `pg.Pool` 并在全局模块中导出。
- `drizzle.config.ts` 读取 `DATABASE_URL`（或自动拼接 `DB_*`）以供 CLI 使用。
- 生产环境如需 SSL，可设置 `DB_SSL=true`，默认 `rejectUnauthorized=false`。

## Clerk 用户认证

- 在 `.env` 中配置 `CLERK_PUBLISHABLE_KEY`、`CLERK_SECRET_KEY`、`CLERK_JWT_ISSUER` 以及可选的 `CLERK_AUTHORIZED_PARTIES`（逗号分隔）。
- `ClerkModule` 基于 `@clerk/backend` 的 `verifyToken` 对 Bearer Token 做服务端验证，并通过 `ClerkAuthGuard` 注入到 `request.auth`。
- 受保护路由示例：`GET /auth/me`，需要 `Authorization: Bearer <JWT>`，控制器可通过 `@AuthUser()` 装饰器读取 `sub`、`sid`、`email` 等声明。
- 若需与前端联调，可在 Clerk 仪表盘创建新的 API Keys，并将前端的 `publishableKey` 与后端的 `secretKey` 对应填写。

## 用户登录 CRUD 接口

依赖 Clerk 鉴权，前端需在请求头附带 `Authorization: Bearer <session_token>`，可调用以下 REST 接口：

- `POST /users`：首次登录或同步 Clerk 资料，Body 中可带 `displayName`、`avatarUrl`；后端会写入/更新 `users` 表并记录最后登录时间。
- `GET /users/me`：返回当前用户在 `users` 表中的信息，包含 `clerkUserId`、`email`、`displayName` 等字段。
- `PATCH /users/me`：更新昵称、头像等个性化信息。
- `DELETE /users/me`：删除后端存储的用户资料（不影响 Clerk 账户），可用于 GDPR 删除流程。

示例命令：

```
curl http://localhost:3000/users/me \
  -H "Authorization: Bearer <SESSION_TOKEN>"
```

所有接口均使用 Drizzle ORM 访问 PostgreSQL 中的 `users` 表，可在需要时扩展字段或添加后台管理路由。

## 产品路线参考

- **Phase 1（MVP）**：完成用户认证、订阅管理、通知渠道与基础推送，验证闭环。
- **Phase 2**：引入 AI 自然语言解读、地址标签、交易意图猜测。
- **Phase 3**：升级为模式级洞察，包含聪明钱追踪、异常检测、项目热度仪表盘。
- **Phase 4**：构建对话式 AI Agent、主动机会发现与个性化风险预警。

详细功能、验收标准及成功指标可见 `docs/PRD.md`，后续模块实现均需与产品里程碑保持一致。
