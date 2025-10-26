# Repository Guidelines

## Project Structure & Module Organization
- `src/`：NestJS 核心代码，`app.module.ts` 聚合全局模块，`database/` 提供 Drizzle Service 与 schema 定义，`config/` 管理环境变量。
- `test/`：Jest 与 Supertest 端到端用例，沿用 `*.e2e-spec.ts` 命名。
- `docs/PRD.md`：产品需求与阶段规划；`docker-compose.yml`、`.env.example`、`drizzle.config.ts` 属于基础设施配置。
- 新模块建议以领域为单位建目录（如 `users/`、`subscriptions/`），包含 `controller/service/dto` 子文件，保持与 Nest 依赖注入结构一致。

## Build, Test, and Development Commands
- `pnpm run start:dev`：热重载开发模式。
- `pnpm run build`：编译 TypeScript 至 `dist/`。
- `pnpm run lint`：顺序执行 Prettier、ESLint、`tsc --noEmit`，用于提交前综合检查。
- `pnpm run test` / `pnpm run test:e2e`：运行单元或端到端测试。
- `pnpm run db:generate|db:migrate|db:studio`：Drizzle CLI 生成迁移、执行迁移与打开 Studio。

## Coding Style & Naming Conventions
- 语言：TypeScript，Module Resolution 采用 `nodenext`。
- 格式化：Prettier（`.prettierrc`）使用 2 空格缩进、单引号、100 列宽；`pnpm run format` 会写入更改。
- Lint：ESLint + `@typescript-eslint`，禁用 `any` 需自证理由；测试环境自动注入 Jest 全局。
- 命名：类与装饰器使用 `PascalCase`，文件使用 `kebab-case.ts`，数据库表定义位于 `src/database/schema`。

## Testing Guidelines
- 框架：Jest + Supertest。单元测试以 `*.spec.ts` 结尾，端到端测试放在 `test/`。
- 尽量为新模块提供最小可行测试，包括成功路径与常见异常。
- 覆盖率未强制，但建议关注高风险模块（认证、订阅逻辑、数据库访问）。

## Commit & Pull Request Guidelines
- Commit 信息采用祈使句，可选遵循 `feat: description`、`fix: description` 格式；一次提交聚焦单一变更。
- PR 描述需包含：变更摘要、测试结果（命令输出或截图）、关联 Issue/任务链接；涉及接口或配置调整时更新 README 或相关文档。

## Security & Configuration Tips
- 从 `.env.example` 复制 `.env`，不要将真实凭据提交仓库。
- 通过 `docker compose up -d postgres` 启动数据库；如修改端口，同步更新 `.env` 与 `drizzle.config.ts`。
- `DrizzleService` 默认关闭 SSL，部署至云环境时将 `DB_SSL=true` 并配置证书。
