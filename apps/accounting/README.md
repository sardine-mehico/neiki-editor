# Accounting App — Foundation

Cross-platform accounting workspace: task management, recurring invoices, and
a Telegram bot — built as a Next.js + NestJS monorepo.

## Project Structure

```
apps/accounting/
├── DesignSystem.md          # Single source of truth for visual + interaction language
├── package.json             # Workspace root (pnpm)
├── pnpm-workspace.yaml
├── .env.example
│
├── prisma/                  # Shared database schema
│   └── schema.prisma        # Users · Tasks · Invoices · RecurringRules · TelegramLinks
│
├── web/                     # Next.js 14 (App Router) — frontend
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx           # Shell: Sidebar + CommandBar + main grid
│   │   │   ├── page.tsx             # Dashboard home (Bento)
│   │   │   ├── tasks/page.tsx
│   │   │   ├── invoices/page.tsx
│   │   │   ├── clients/page.tsx
│   │   │   └── settings/page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/          # Sidebar, CommandBar, Shell, PageHeader
│   │   ├── dashboard/       # KPI cards, BentoGrid building blocks
│   │   ├── tasks/           # TaskList, TaskForm, StatusBadge
│   │   └── ui/              # shadcn primitives (Button, Input, Card, Badge, Dialog…)
│   ├── lib/
│   │   ├── utils.ts         # cn() helper
│   │   ├── motion.ts        # Framer Motion tokens
│   │   └── api.ts           # Fetch client → NestJS
│   ├── tailwind.config.ts
│   ├── postcss.config.mjs
│   ├── next.config.mjs
│   └── tsconfig.json
│
└── api/                     # NestJS — backend, bot, scheduler
    ├── src/
    │   ├── main.ts                  # Bootstrap, CORS, validation
    │   ├── app.module.ts            # Wires all feature modules
    │   ├── prisma/                  # PrismaService (singleton)
    │   ├── users/
    │   ├── tasks/                   # CRUD over Task model
    │   ├── invoices/                # CRUD + status transitions
    │   ├── recurring/               # BullMQ producer + processor
    │   ├── queue/                   # BullMQ / Redis module
    │   ├── telegram/                # Telegraf bot + webhook controller
    │   ├── health/                  # Liveness / readiness
    │   └── common/                  # Pipes, filters, decorators
    ├── nest-cli.json
    ├── tsconfig.json
    └── package.json
```

### How the pieces connect

- **Next.js (web)** is presentation-only. It calls the NestJS API at
  `NEXT_PUBLIC_API_URL` and never touches Prisma directly.
- **NestJS (api)** owns Prisma, BullMQ producers/processors, and the Telegram
  webhook. It is the only process that talks to PostgreSQL and Redis.
- **BullMQ (recurring)** has two halves living inside the API process:
  - *Producer* — `RecurringService.scheduleNext()` enqueues an `invoice:generate`
    job at the next `nextRunAt` of each `RecurringRule`.
  - *Processor* — `RecurringProcessor` consumes the job, creates the Invoice,
    advances `nextRunAt`, and (optionally) notifies the user via Telegram.
- **Telegram (telegraf)** is exposed at `POST /telegram/webhook`. Users link
  their Telegram account through a one-time `/link <code>` command that
  resolves to a `TelegramLink` row.

### Development

```bash
pnpm install
docker compose up -d postgres redis   # local infra
pnpm --filter @acc/api prisma migrate dev
pnpm dev                              # runs web + api concurrently
```

### Environment

See `.env.example`. Required variables:

- `DATABASE_URL` — PostgreSQL connection string
- `REDIS_URL` — Redis connection string
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`
- `NEXT_PUBLIC_API_URL` — e.g. `http://localhost:4000`
