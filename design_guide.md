# Einfach Admin — Design Guide

> The admin panel is a **separate application** at `admin.einfachdesignstudio.com`, but it speaks the **same visual language** as the marketing site at `www.einfachdesignstudio.com`. Same colors, same fonts, same restraint — adapted for data-dense, task-oriented work.

---

## 1. Design Philosophy

The marketing site follows six principles. The admin inherits all of them, reinterpreted for dashboard context:

| Marketing Principle | Admin Interpretation |
|---|---|
| Editorial over decorative | Data leads. No ornamental charts, no decorative flourishes. Clean tables, clear hierarchy. |
| Dark-first, considered | Dark mode default. Light mode as an equal sibling, not afterthought. System preference respected. |
| Restraint with one warm spark | Near-black + cream carry the interface. Red accent is decisive — used for CTAs, alerts, active states, destructive actions only. |
| Motion with intent | Subtle page transitions, skeleton loading states. No bouncing, no gratuitous animation. Motion communicates state changes. |
| Numbered, systematic | Grid discipline. Consistent spacing scale. Every element aligned to the system. |
| Tactile type contrast | Fraunces for page titles and KPI values. Geist for everything else (labels, tables, body, nav). |

### Admin-Specific Additions

- **Data density over whitespace** — Admin screens prioritize information density. Less section padding than the marketing site, but still breathing room.
- **Functional first** — Every element earns its place. No hero sections, no parallax, no scroll reveals.
- **Consistent interaction patterns** — Same action, same affordance, everywhere. Delete is always red. Cancel is always secondary.

---

## 2. Color Tokens

### Core Palette — Mapped to shadcn/ui Variables

The admin reuses the exact same color values as the marketing site, mapped to shadcn/ui's expected CSS variable naming:

```css
/* ===== DARK MODE (default) ===== */
:root {
  /* Core */
  --background:         0 100% 3%;      /* #000f08 — near-black with green tint */
  --foreground:         39 38% 85%;     /* #e9e0c9 — warm cream */

  /* Primary (accent red) */
  --primary:            357 97% 66%;    /* #fb3640 */
  --primary-foreground: 0 0% 100%;      /* white */

  /* Secondary (surface) */
  --secondary:          39 38% 85% / 0.06;  /* foreground at 6% — card bg */
  --secondary-foreground: 39 38% 85%;       /* cream */

  /* Muted */
  --muted:              39 38% 85% / 0.06;  /* same as surface */
  --muted-foreground:   39 38% 85% / 0.55;  /* ~55% cream */

  /* Accent (same as primary for admin) */
  --accent:             39 38% 85% / 0.06;
  --accent-foreground:  39 38% 85%;

  /* Destructive */
  --destructive:        357 97% 66%;    /* same red — accent IS destructive here */
  --destructive-foreground: 0 0% 100%;

  /* Borders & inputs */
  --border:             39 38% 85% / 0.12;  /* cream at 12% */
  --input:              39 38% 85% / 0.12;
  --ring:               357 97% 66%;         /* accent red for focus rings */

  /* Cards, popovers */
  --card:               0 100% 3%;           /* same as background */
  --card-foreground:    39 38% 85%;
  --popover:            0 100% 3%;
  --popover-foreground: 39 38% 85%;

  /* Sidebar (admin-specific) */
  --sidebar-background:   0 100% 2%;         /* slightly darker than bg */
  --sidebar-foreground:   39 38% 85%;
  --sidebar-border:       39 38% 85% / 0.08;
  --sidebar-accent:       39 38% 85% / 0.08;
  --sidebar-accent-foreground: 39 38% 85%;
  --sidebar-primary:      357 97% 66%;       /* accent red */
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-muted:        39 38% 85% / 0.06;
  --sidebar-muted-foreground: 39 38% 85% / 0.55;
  --sidebar-ring:         357 97% 66%;

  /* Chart colors */
  --chart-1: 357 97% 66%;    /* accent red */
  --chart-2: 39 38% 70%;     /* warm gold */
  --chart-3: 160 40% 45%;    /* teal (complementary) */
  --chart-4: 25 60% 55%;     /* warm orange */
  --chart-5: 210 30% 55%;    /* steel blue */

  /* Custom Einfach tokens (not shadcn) */
  --accent-soft:  357 95% 71%;   /* #fc6d72 — lighter red for hover glows */
  --accent-deep:  355 80% 48%;   /* #c92730 — deeper red for active/pressed */
  --accent-glow:  357 97% 66% / 0.14;  /* halo / focus ring glow */
  --surface:      39 38% 85% / 0.05;    /* translucent card surface */
  --line:         39 38% 85% / 0.14;    /* hairlines, dividers */

  /* Radius */
  --radius: 0.375rem;  /* 6px — rounded-sm equivalent */
}

/* ===== LIGHT MODE ===== */
.light {
  --background:         39 38% 85%;     /* #e9e0c9 — warm cream */
  --foreground:         0 100% 3%;      /* #000f08 — near-black */

  --primary:            357 97% 66%;    /* #fb3640 — same red */
  --primary-foreground: 0 0% 100%;

  --secondary:          0 100% 3% / 0.045;
  --secondary-foreground: 0 100% 3%;

  --muted:              0 100% 3% / 0.045;
  --muted-foreground:   0 100% 3% / 0.55;

  --accent:             0 100% 3% / 0.045;
  --accent-foreground:  0 100% 3%;

  --destructive:        357 97% 66%;
  --destructive-foreground: 0 0% 100%;

  --border:             0 100% 3% / 0.16;
  --input:              0 100% 3% / 0.16;
  --ring:               357 97% 66%;

  --card:               39 38% 85%;
  --card-foreground:    0 100% 3%;
  --popover:            39 38% 85%;
  --popover-foreground: 0 100% 3%;

  --sidebar-background:   39 38% 82%;
  --sidebar-foreground:   0 100% 3%;
  --sidebar-border:       0 100% 3% / 0.1;
  --sidebar-accent:       0 100% 3% / 0.06;
  --sidebar-accent-foreground: 0 100% 3%;
  --sidebar-primary:      357 97% 66%;
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-muted:        0 100% 3% / 0.045;
  --sidebar-muted-foreground: 0 100% 3% / 0.55;
  --sidebar-ring:         357 97% 66%;

  --accent-soft:  355 80% 48%;   /* #c92730 — swaps direction in light */
  --accent-deep:  355 73% 36%;   /* #9c1d25 */
  --accent-glow:  357 97% 66% / 0.14;
  --surface:      0 100% 3% / 0.045;
  --line:         0 100% 3% / 0.16;
}
```

### Status Colors (Admin-Specific)

Used for lead status badges and pipeline visualization:

```css
:root {
  /* Status palette — designed to work on both dark and light backgrounds */
  --status-new:         210 100% 56%;   /* Blue — fresh leads */
  --status-contacted:   35 92% 55%;     /* Amber — in progress */
  --status-scheduled:   270 60% 60%;    /* Purple — booked */
  --status-completed:   145 63% 42%;    /* Green — done */
  --status-cancelled:   0 0% 50%;       /* Gray — cancelled */
}
```

### Color Usage Rules

| Context | Color | Token |
|---|---|---|
| Primary CTA buttons | Red | `--primary` |
| Destructive actions (delete, archive) | Red | `--destructive` |
| Success states, completed | Green | `--status-completed` |
| Warning, attention | Amber | `--status-contacted` |
| Focus rings | Red glow | `--ring` + `--accent-glow` |
| Sidebar active item | Red text | `--sidebar-primary` |
| Links in body text | Inherit + underline | `--foreground` |
| Secondary/cancel buttons | Ghost | `border + --foreground` |
| KPI trend up | Green | `--status-completed` |
| KPI trend down | Red | `--destructive` |

---

## 3. Typography

### Font Families

Identical to the marketing site:

```css
/* Display — headings, KPI values, page titles */
--font-display: 'Fraunces', Georgia, 'Times New Roman', serif;
/* Variable axes: opsz (optical sizing), SOFT */
/* Default settings: font-optical-sizing: auto; letter-spacing: -0.02em; */

/* Body — everything else */
--font-sans: 'Geist', ui-sans-serif, system-ui, -apple-system, sans-serif;
/* OpenType features: "ss01", "cv01" */
```

### Type Scale for Admin

| Element | Font | Size | Weight | Line-height |
|---|---|---|---|---|
| Page title | Fraunces | `text-2xl` (1.5rem) | 300 (light) | 1.15 |
| Section heading | Fraunces | `text-xl` (1.25rem) | 300 | 1.2 |
| KPI values | Fraunces | `text-3xl` (1.875rem) | 300 | 1.1 |
| Card heading | Geist | `text-base` (1rem) | 500 (medium) | 1.5 |
| Table header | Geist | `text-xs` (0.75rem) | 500 | 1.4 |
| Table cell | Geist | `text-sm` (0.875rem) | 400 | 1.5 |
| Label | Geist | `text-sm` | 500 | 1.5 |
| Body text | Geist | `text-sm` | 400 | 1.5 |
| Caption / helper | Geist | `text-xs` | 400 | 1.4 |
| Nav item | Geist | `text-sm` | 400 → 500 (active) | 1.5 |
| Eyebrow | Geist | `0.74rem` | 500 | default |

### Eyebrow Utility (Reused from Marketing)

```css
.eyebrow {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: hsl(var(--muted-foreground));
  font-weight: 500;
}
```

---

## 4. Layout

### Admin Shell Structure

```
┌──────────────────────────────────────────────────────────┐
│ ┌─────────┐ ┌──────────────────────────────────────────┐ │
│ │         │ │  Topbar (breadcrumbs, search, user menu) │ │
│ │         │ ├──────────────────────────────────────────┤ │
│ │ Sidebar │ │                                          │ │
│ │  240px  │ │          Main Content Area               │ │
│ │         │ │          (max-width: 1280px)              │ │
│ │         │ │          (px-6 md:px-8)                   │ │
│ │         │ │                                          │ │
│ │         │ │                                          │ │
│ └─────────┘ └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### Sidebar

- **Width:** 240px (expanded), icon-only when collapsed
- **Background:** `--sidebar-background` (slightly darker than page bg)
- **Border:** right border using `--sidebar-border`
- **Contents:**
  - Logo (Einfach monogram + wordmark) — top
  - Navigation groups with section labels
  - Theme toggle — bottom
  - User avatar + name — bottom

### Sidebar Navigation Groups

```
── Dashboard

── Leads
   ├── All Consultations
   ├── Follow-ups
   └── Analytics

── Content
   ├── Projects
   └── Services

── Settings
   ├── Users
   └── Account
```

### Topbar

- **Height:** 56px
- **Border:** bottom border using `--border`
- **Contents:** Breadcrumbs (left), Global search (center, optional), User menu (right)

### Content Area

- **Max width:** 1280px (matches marketing site `--container-content`)
- **Padding:** `px-6 md:px-8`, `py-6`
- **Page header:** Page title (Fraunces) + optional description + action buttons

### Responsive Behavior

| Breakpoint | Sidebar | Content |
|---|---|---|
| `≥1024px` (lg) | Expanded (240px) | Full layout |
| `768–1023px` (md) | Collapsed (icon-only, 56px) | Wider content |
| `<768px` (sm) | Hidden, hamburger toggle → overlay | Full width |

---

## 5. Component Patterns

### Buttons

Follow the marketing site's button styling exactly:

```
Primary:     rounded-sm px-7 py-3.5 text-sm font-medium tracking-wide
             bg-primary text-primary-foreground hover:bg-[hsl(var(--accent-deep))]
             shadow-[0_8px_30px_-12px_rgba(251,54,64,0.6)]

Ghost:       rounded-sm px-7 py-3.5 text-sm font-medium tracking-wide
             border border-border bg-foreground/10 text-foreground backdrop-blur-md
             hover:border-primary hover:text-primary
             hover:shadow-[0_0_0_1px_#fb3640,0_0_28px_-6px_rgba(251,54,64,0.65)]

Secondary:   rounded-sm px-4 py-2 text-sm font-medium
             border border-border text-foreground
             hover:bg-secondary

Destructive: rounded-sm px-4 py-2 text-sm font-medium
             bg-destructive text-destructive-foreground
             hover:bg-[hsl(var(--accent-deep))]

Icon:        rounded-sm h-9 w-9 border border-border
             text-muted-foreground hover:text-primary hover:border-primary/50
```

### Inputs

Match the marketing site's form fields:

```
Base:    rounded-sm border bg-[hsl(var(--surface))] px-4 py-2.5 text-sm text-foreground
         placeholder:text-muted-foreground/60 outline-none transition-colors
         focus:border-primary

Label:   .eyebrow class (uppercase, tracked, muted)

Error:   mt-1.5 text-xs text-primary (accent red)
```

### Data Tables

- **Header:** `bg-muted/50`, `text-xs font-medium uppercase tracking-wider text-muted-foreground`
- **Rows:** `border-b border-border hover:bg-muted/30 transition-colors`
- **Selected row:** `bg-primary/5`
- **Cell padding:** `px-4 py-3`
- **Pagination:** bottom bar with page controls
- **Empty state:** centered icon + text, muted

### Cards

```
rounded-sm border border-border bg-card p-6
```

- No shadows by default (shadows reserved for elevated elements like modals/popovers)
- Hover state (if interactive): `hover:border-primary/30 transition-colors`

### Badges (Status)

```
inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-medium

New:        bg-[hsl(var(--status-new)/0.15)]       text-[hsl(var(--status-new))]
Contacted:  bg-[hsl(var(--status-contacted)/0.15)] text-[hsl(var(--status-contacted))]
Scheduled:  bg-[hsl(var(--status-scheduled)/0.15)] text-[hsl(var(--status-scheduled))]
Completed:  bg-[hsl(var(--status-completed)/0.15)] text-[hsl(var(--status-completed))]
Cancelled:  bg-muted/30                             text-muted-foreground
```

### Modals / Dialogs

Match the marketing modal pattern:

```
Overlay:  fixed inset-0 z-50 bg-background/80 backdrop-blur-md
Panel:    max-w-lg rounded-sm border border-border bg-background shadow-2xl
Header:   border-b border-border p-5
Close:    h-9 w-9 rounded-sm border border-border text-muted-foreground
          hover:border-primary hover:text-primary
```

### Toast Notifications

- Use Sonner (shadcn/ui default)
- Position: bottom-right
- Style: `rounded-sm border border-border bg-card`
- Success: green left-border accent
- Error: red left-border accent

---

## 6. Border Radius

The marketing site uses **exclusively `rounded-sm` (2px)** for all interactive elements. The admin follows suit:

| Element | Radius |
|---|---|
| Buttons | `rounded-sm` (0.375rem) |
| Inputs | `rounded-sm` |
| Cards | `rounded-sm` |
| Modals | `rounded-sm` |
| Badges | `rounded-sm` |
| Tables | `rounded-sm` (wrapper only) |
| Dropdowns | `rounded-sm` |
| **Exception:** Avatar | `rounded-full` |
| **Exception:** Status dot indicators | `rounded-full` |

> [!IMPORTANT]
> `--radius: 0.375rem` is the global radius. shadcn/ui's radius system will derive all sizes from this.

---

## 7. Shadows

Minimal shadow usage — matching the marketing site's restraint:

| Element | Shadow |
|---|---|
| Primary button | `0 8px 30px -12px rgba(251,54,64,0.6)` |
| Ghost button hover | `0 0 0 1px #fb3640, 0 0 28px -6px rgba(251,54,64,0.65)` |
| Modal panel | `shadow-2xl` (Tailwind) |
| Dropdown menu | `shadow-lg` |
| Everything else | No shadow |

---

## 8. Animation & Motion

### Principles

- **No Lenis smooth scrolling** — admin uses native scroll
- **No scroll reveals** — content appears immediately
- **No Framer Motion dependency** — admin uses CSS transitions only (lighter bundle)
- **State transitions only** — animate what changes, not what loads

### Transition Defaults

```css
/* Standard transition for color/opacity */
transition-colors duration-300

/* Ease curve (matches marketing site) */
transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);

/* Sidebar collapse */
transition: width 200ms ease;

/* Page transitions (optional, via Next.js) */
opacity fade: 150ms
```

### Loading States

- **Skeleton loaders** for tables and cards (pulsing `bg-muted animate-pulse`)
- **Spinner** for button loading states (small, uses `--primary`)
- No progress bars except for file uploads

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

---

## 9. Iconography

- **Library:** Lucide React (same as marketing site)
- **Size:** `h-4 w-4` default, `h-5 w-5` for sidebar nav
- **Color:** `text-muted-foreground` default, `text-primary` for active/accent
- **Stroke width:** Default (2px)

### Key Icons (by section)

| Section | Icon |
|---|---|
| Dashboard | `LayoutDashboard` |
| Consultations | `MessageSquareText` |
| Follow-ups | `CalendarClock` |
| Analytics | `BarChart3` |
| Projects | `FolderOpen` |
| Services | `Layers` |
| Users | `Users` |
| Settings | `Settings` |
| Search | `Search` |
| Theme toggle | `Monitor` / `Moon` / `Sun` |

---

## 10. Theme System

### Implementation

Identical to the marketing site:

```tsx
// next-themes provider
<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
  {children}
</ThemeProvider>
```

### Toggle Behavior

Three-state cycle (matching marketing site): `system → light → dark → system`

### Viewport Theme Color

```tsx
// Dynamic meta theme-color for mobile browsers
light: #e9e0c9
dark:  #000f08
```

---

## 11. Login Page Design

The login page is a standalone page (no sidebar, no topbar) with:

- Centered card layout
- Logo (Einfach monogram + "Einfach." wordmark) at top
- Email input field
- Password input field
- "Sign in" primary button
- Error message area (red text)
- Dark/light background matching the current theme
- Subtle `bg-surface` card on top of `bg-background`
- No registration link (admin users are invited by owners)

---

## 12. Empty States

Every data view needs an empty state:

```
┌─────────────────────────────────┐
│                                 │
│         [Lucide Icon]           │
│      h-12 w-12 text-muted      │
│                                 │
│    No consultations yet         │
│    text-lg font-display         │
│                                 │
│    Leads will appear here       │
│    when visitors submit the     │
│    consultation form.           │
│    text-sm text-muted           │
│                                 │
└─────────────────────────────────┘
```

---

## 13. Accessibility

Carried over from the marketing site:

- **AA contrast** on both themes (verified)
- **Focus-visible rings** use `--ring` (accent red) with `ring-offset-background`
- **Semantic HTML** — proper `<nav>`, `<main>`, `<aside>`, `<table>` elements
- **ARIA attributes** on interactive elements (toggles, dropdowns, modals)
- **Keyboard navigation** — all interactive elements reachable via Tab
- **Screen reader text** via `sr-only` class where needed
- **Reduced motion** respected for all animations

---

## 14. Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js 16 (App Router) | Match marketing site version |
| Runtime | React 19 | Match marketing site |
| Language | TypeScript 5 | Strict mode |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) | Match marketing site approach |
| UI Components | shadcn/ui | Themed to match Einfach design tokens |
| Data Tables | TanStack Table v8 | Via shadcn/ui DataTable |
| Charts | Recharts 2.x | For analytics dashboard |
| Forms | React Hook Form + Zod | Zod already used in marketing site |
| Auth | Supabase Auth (`@supabase/ssr`) | Email/password only |
| Database | Supabase (PostgreSQL) | Same project as marketing site |
| Storage | Supabase Storage | For project images |
| Toasts | Sonner | shadcn/ui default toast lib |
| Icons | Lucide React | Same as marketing site |
| Theme | next-themes | Same as marketing site |
| Date utils | date-fns | For formatting timestamps |
| Class utils | clsx + tailwind-merge | `cn()` helper, same as marketing site |

> [!NOTE]
> **No Framer Motion.** The admin panel uses CSS transitions only. Framer Motion is reserved for the editorial marketing experience. The admin prioritizes bundle size and simplicity.

---

## 15. File Structure Reference

```
einfach-admin/
├── app/
│   ├── globals.css              ← @theme tokens, custom utilities
│   ├── layout.tsx               ← Root layout (fonts, theme provider)
│   ├── login/
│   │   └── page.tsx             ← Login page
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts         ← Auth callback handler
│   ├── (dashboard)/             ← Route group (authenticated)
│   │   ├── layout.tsx           ← Dashboard shell (sidebar + topbar)
│   │   ├── page.tsx             ← Dashboard home (KPIs + recent)
│   │   ├── consultations/
│   │   │   ├── page.tsx         ← Leads table
│   │   │   └── [id]/
│   │   │       └── page.tsx     ← Lead detail + notes + follow-ups
│   │   ├── follow-ups/
│   │   │   └── page.tsx         ← Follow-ups view
│   │   ├── analytics/
│   │   │   └── page.tsx         ← Charts + metrics
│   │   ├── projects/
│   │   │   ├── page.tsx         ← Projects list
│   │   │   ├── new/
│   │   │   │   └── page.tsx     ← Create project
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx ← Edit project
│   │   ├── services/
│   │   │   └── page.tsx         ← Services management
│   │   └── settings/
│   │       ├── page.tsx         ← Account settings
│   │       └── users/
│   │           └── page.tsx     ← User management
│   └── api/
│       └── ...                  ← API routes as needed
├── components/
│   ├── ui/                      ← shadcn/ui components (auto-generated)
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── topbar.tsx
│   │   └── breadcrumbs.tsx
│   ├── consultations/
│   │   ├── columns.tsx          ← TanStack Table column defs
│   │   ├── data-table.tsx       ← Table component
│   │   ├── status-badge.tsx
│   │   ├── lead-detail.tsx
│   │   ├── notes-timeline.tsx
│   │   └── followup-form.tsx
│   ├── analytics/
│   │   ├── kpi-card.tsx
│   │   ├── lead-trend-chart.tsx
│   │   ├── source-chart.tsx
│   │   └── date-range-picker.tsx
│   ├── projects/
│   │   ├── project-form.tsx
│   │   ├── image-upload.tsx
│   │   └── gallery-manager.tsx
│   ├── services/
│   │   └── service-form.tsx
│   ├── settings/
│   │   ├── user-table.tsx
│   │   └── invite-form.tsx
│   ├── logo.tsx                 ← Reuse from marketing (Einfach. with accent dot)
│   ├── theme-toggle.tsx         ← Same 3-state cycle
│   └── theme-provider.tsx       ← Same next-themes wrapper
├── lib/
│   ├── supabase/
│   │   ├── client.ts            ← Browser client
│   │   ├── server.ts            ← Server client
│   │   ├── admin.ts             ← Service role client (for admin ops)
│   │   └── database.types.ts    ← Generated types
│   └── utils.ts                 ← cn() helper
├── middleware.ts                 ← Auth protection
├── public/
│   └── einfach-monogram.png
├── next.config.ts
├── package.json
├── tsconfig.json
└── postcss.config.mjs
```
