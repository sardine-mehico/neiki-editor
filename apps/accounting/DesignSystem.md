# DesignSystem.md — Accounting App

Single source of truth for visual and interaction language. Every component
must reference this file in a header comment (`// @design-ref DesignSystem.md`)
and conform to the tokens defined here.

---

## 1. Aesthetic Principles

| Principle        | Rule                                                                 |
| ---------------- | -------------------------------------------------------------------- |
| Hierarchy        | Type weight + size establish hierarchy; never color alone.           |
| Depth            | 1px borders + `bg-white` cards over `slate-50` page. No drop shadows.|
| Density          | Information-dense, but generous internal padding (16–24px).          |
| Whitespace       | Outer page gutters never below 24px (`px-6`).                        |
| Motion           | Subtle — fade + 20px slide-up on mount, 220ms ease-out.              |

---

## 2. Color Tokens

All tokens map to Tailwind utility classes. Do not introduce raw hex outside
this file.

| Token              | Hex       | Tailwind            | Usage                           |
| ------------------ | --------- | ------------------- | ------------------------------- |
| `surface.page`     | `#F8FAFC` | `bg-slate-50`       | Page background                 |
| `surface.card`     | `#FFFFFF` | `bg-white`          | Cards, panels, dialogs          |
| `surface.muted`    | `#F1F5F9` | `bg-slate-100`      | Subtle fills, hover states      |
| `border.subtle`    | `#E2E8F0` | `border-slate-200`  | Default card / divider border   |
| `border.strong`    | `#CBD5E1` | `border-slate-300`  | Focused inputs                  |
| `text.primary`     | `#0F172A` | `text-slate-900`    | Headings, primary copy          |
| `text.secondary`   | `#475569` | `text-slate-600`    | Body                            |
| `text.muted`       | `#94A3B8` | `text-slate-400`    | Labels, hints, metadata         |
| `accent.primary`   | `#4F46E5` | `bg-indigo-600`     | Primary actions, focus rings    |
| `accent.soft`      | `#EEF2FF` | `bg-indigo-50`      | Selected nav, info badges       |
| `status.success`   | `#16A34A` | `text-green-600`    | Paid, completed                 |
| `status.warning`   | `#D97706` | `text-amber-600`    | Pending, due soon               |
| `status.danger`    | `#DC2626` | `text-red-600`      | Overdue, failed                 |

---

## 3. Typography

Font stack: `Geist`, falling back to `Inter`, then system UI.

| Role            | Size / LH          | Weight | Tracking |
| --------------- | ------------------ | ------ | -------- |
| Display         | 28px / 34px        | 600    | -0.02em  |
| H1 (page)       | 22px / 28px        | 600    | -0.015em |
| H2 (section)    | 16px / 22px        | 600    | -0.01em  |
| Body            | 14px / 20px        | 400    | 0        |
| Data / Mono     | 13px / 18px        | 500    | 0        |
| Caption / Label | 12px / 16px        | 500    | 0.01em   |

Numbers always use `tabular-nums` for column alignment.

---

## 4. Spacing — 4px Grid

Only multiples of 4 are valid. Canonical scale:

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64`

| Context              | Value      |
| -------------------- | ---------- |
| Icon → label gap     | 8px        |
| Form field gap       | 12px       |
| Card inner padding   | 20–24px    |
| Section vertical gap | 32px       |
| Page gutter          | 24px (sm) / 32px (lg) |

---

## 5. Radius & Borders

| Token            | Value     | Use                              |
| ---------------- | --------- | -------------------------------- |
| `radius.sm`      | 6px       | Badges, inputs                   |
| `radius.md`      | 8px       | Buttons, list rows               |
| `radius.lg`      | 12px      | Cards, dialogs                   |
| `radius.xl`      | 16px      | Bento boxes                      |

Borders: always `1px solid` using `border-slate-200`. Never combine with shadow.

---

## 6. Components

### Button

- Primary: `bg-slate-900 text-white hover:bg-slate-800`
- Secondary: `bg-white border border-slate-200 text-slate-900 hover:bg-slate-50`
- Ghost: `text-slate-600 hover:bg-slate-100`
- Destructive: `bg-red-600 text-white hover:bg-red-700`
- Height: 36px default, 32px compact, 40px large. Padding `px-3.5`.

### Input

- 36px height, `border-slate-200`, focus `ring-2 ring-indigo-500/30 border-indigo-500`.
- Placeholder uses `text-slate-400`.

### Card

- `bg-white border border-slate-200 rounded-xl`.
- Header: `px-6 py-4 border-b border-slate-200`.
- Body: `px-6 py-5`.

### Badge (status)

- `inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium`
- Pending: `bg-amber-50 text-amber-700 ring-1 ring-amber-200`
- In Progress: `bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200`
- Completed: `bg-green-50 text-green-700 ring-1 ring-green-200`
- Cancelled: `bg-slate-100 text-slate-600 ring-1 ring-slate-200`

---

## 7. Motion

Tokens live in `web/lib/motion.ts`. Defaults:

```ts
fadeUp = { initial:{opacity:0,y:20}, animate:{opacity:1,y:0}, transition:{duration:0.22, ease:[0.22,0.61,0.36,1]} }
```

Stagger child reveals by 40ms. Never animate layout-shifting properties on hover.

---

## 8. Layout — Bento Grid

12-column CSS grid, 16px gutter. Cards declare their span with
`col-span-{n}`. Common patterns:

- KPI row: four `col-span-3` cards.
- Primary work area: `col-span-8` paired with `col-span-4` aside.
- Full-width tables: `col-span-12` inside a bordered card.

---

## 9. Accessibility

- Minimum AA contrast against `bg-white` and `bg-slate-50`.
- Focus rings always visible: `focus-visible:ring-2 ring-indigo-500/40`.
- Icon-only buttons require `aria-label`.
