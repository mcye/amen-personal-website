# Amen Personal Website

Next.js + Payload CMS 一体化个人网站基础工程，当前包含：
- App Router + TypeScript + Tailwind 基础
- i18n 路由骨架（`zh-CN`, `en-US`）
- Payload 基础内容模型（`posts/projects/experiences/contacts/users`）
- 基础单元测试与 E2E 测试入口

## Quick Start

1. 安装依赖

```bash
pnpm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

3. 启动开发环境

```bash
pnpm dev
```

## Commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm payload:generate-types
```

## Notes

- `/` 会自动重定向到默认语言 `/zh-CN`
- `/admin` 当前是占位页面，下一阶段挂载 Payload Admin
- Payload 配置文件位于 `payload.config.ts`
