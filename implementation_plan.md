# Einfach Admin — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full-featured admin panel at `admin.einfachdesignstudio.com` for managing leads, projects, services, analytics, and users — sharing the same Supabase project as the marketing site.

**Architecture:** Separate Next.js 16 application with Supabase Auth (email/password), shadcn/ui themed to match the Einfach design system, TanStack Table for data, Recharts for analytics, and role-based access control via a `profiles` table.

**Tech Stack:** Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS v4 · shadcn/ui · TanStack Table v8 · Recharts 2 · Supabase (Auth + DB + Storage) · React Hook Form + Zod · next-themes · Sonner · Lucide React · date-fns

## Global Constraints

- Same Supabase project as the marketing site (same `SUPABASE_URL`, same database)
- Anonymous insert policies on `consultations` must be preserved (marketing site forms depend on them)
- All colors, fonts (Fraunces + Geist), and theme behavior must match `design_guide.md` exactly
- Border radius: `rounded-sm` (0.375rem) everywhere, except avatars and dot indicators (`rounded-full`)
- No Framer Motion — CSS transitions only
- All components use shadcn/ui, themed with Einfach design tokens
- Forms validated with Zod schemas
- Commit after each task completes

## Phase Overview

| Phase | Scope | Estimate |
|---|---|---|
| **Phase 1** | Project scaffolding, auth, leads table | Foundation |
| **Phase 2** | Lead detail, CRM features (notes, follow-ups) | Core CRM |
| **Phase 3** | Analytics dashboard | Insights |
| **Phase 4** | Project portfolio CMS | Content management |
| **Phase 5** | Services management | Content management |
| **Phase 6** | User & role management | Administration |

---

# Phase 1: Foundation — Scaffolding, Auth & Leads Table

---

### Task 1: Project Scaffolding

**Files:**
- Create: `einfach-admin/package.json`
- Create: `einfach-admin/next.config.ts`
- Create: `einfach-admin/tsconfig.json`
- Create: `einfach-admin/postcss.config.mjs`
- Create: `einfach-admin/app/globals.css`
- Create: `einfach-admin/app/layout.tsx`
- Create: `einfach-admin/lib/utils.ts`
- Create: `einfach-admin/public/einfach-monogram.png` (copy from marketing site)

**Interfaces:**
- Produces: Next.js app shell, `cn()` utility, global CSS tokens, root layout with fonts and theme provider

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /home/jitin/einfach-admin
npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --turbopack --yes
```

> Note: Run `npx create-next-app@latest --help` first to verify available flags. The goal is non-interactive setup.

- [ ] **Step 2: Install core dependencies**

```bash
cd /home/jitin/einfach-admin
npm install @supabase/ssr @supabase/supabase-js next-themes lucide-react sonner date-fns zod react-hook-form @hookform/resolvers recharts clsx tailwind-merge
```

- [ ] **Step 3: Copy the Einfach monogram asset**

```bash
cp /home/jitin/einfach-design-studio/public/einfach-monogram.png /home/jitin/einfach-admin/public/
```

- [ ] **Step 4: Configure `postcss.config.mjs`**

```js
// postcss.config.mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

- [ ] **Step 5: Configure `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

- [ ] **Step 6: Create `app/globals.css` with Einfach design tokens**

Write the complete CSS file with:
- Tailwind v4 `@import "tailwindcss"` 
- `@theme inline` block mapping all shadcn/ui variables to Einfach values
- Dark mode tokens on `:root` (default)
- Light mode tokens on `.light` class
- System preference media queries
- Custom utilities: `.eyebrow`, `.container-edge`, `.hairline`
- Status color tokens
- Custom scrollbar styles
- Selection styles
- Reduced motion support

Reference: `design_guide.md` Section 2 (Color Tokens) for exact values.

```css
@import "tailwindcss";

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-sidebar-background: hsl(var(--sidebar-background));
  --color-sidebar-foreground: hsl(var(--sidebar-foreground));
  --color-sidebar-border: hsl(var(--sidebar-border));
  --color-sidebar-accent: hsl(var(--sidebar-accent));
  --color-sidebar-accent-foreground: hsl(var(--sidebar-accent-foreground));
  --color-sidebar-primary: hsl(var(--sidebar-primary));
  --color-sidebar-primary-foreground: hsl(var(--sidebar-primary-foreground));
  --color-sidebar-muted: hsl(var(--sidebar-muted));
  --color-sidebar-muted-foreground: hsl(var(--sidebar-muted-foreground));
  --color-sidebar-ring: hsl(var(--sidebar-ring));
  --color-chart-1: hsl(var(--chart-1));
  --color-chart-2: hsl(var(--chart-2));
  --color-chart-3: hsl(var(--chart-3));
  --color-chart-4: hsl(var(--chart-4));
  --color-chart-5: hsl(var(--chart-5));

  --font-display: var(--font-fraunces), Georgia, "Times New Roman", serif;
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, sans-serif;

  --radius-sm: calc(var(--radius) - 2px);
  --radius-md: var(--radius);
  --radius-lg: calc(var(--radius) + 2px);
  --radius-xl: calc(var(--radius) + 4px);
}

/* --- Dark mode (default) --- */
:root {
  --background: 160 100% 3%;
  --foreground: 39 38% 85%;
  --primary: 357 97% 66%;
  --primary-foreground: 0 0% 100%;
  --secondary: 39 38% 85% / 0.06;
  --secondary-foreground: 39 38% 85%;
  --muted: 39 38% 85% / 0.06;
  --muted-foreground: 39 38% 85% / 0.55;
  --accent: 39 38% 85% / 0.06;
  --accent-foreground: 39 38% 85%;
  --destructive: 357 97% 66%;
  --destructive-foreground: 0 0% 100%;
  --border: 39 38% 85% / 0.12;
  --input: 39 38% 85% / 0.12;
  --ring: 357 97% 66%;
  --card: 160 100% 3%;
  --card-foreground: 39 38% 85%;
  --popover: 160 100% 3%;
  --popover-foreground: 39 38% 85%;
  --sidebar-background: 160 100% 2%;
  --sidebar-foreground: 39 38% 85%;
  --sidebar-border: 39 38% 85% / 0.08;
  --sidebar-accent: 39 38% 85% / 0.08;
  --sidebar-accent-foreground: 39 38% 85%;
  --sidebar-primary: 357 97% 66%;
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-muted: 39 38% 85% / 0.06;
  --sidebar-muted-foreground: 39 38% 85% / 0.55;
  --sidebar-ring: 357 97% 66%;
  --chart-1: 357 97% 66%;
  --chart-2: 39 38% 70%;
  --chart-3: 160 40% 45%;
  --chart-4: 25 60% 55%;
  --chart-5: 210 30% 55%;
  --radius: 0.375rem;

  /* Einfach custom tokens */
  --accent-soft: 357 95% 71%;
  --accent-deep: 355 80% 48%;
  --accent-glow: 357 97% 66% / 0.14;
  --surface: 39 38% 85% / 0.05;
  --line: 39 38% 85% / 0.14;

  /* Status colors */
  --status-new: 210 100% 56%;
  --status-contacted: 35 92% 55%;
  --status-scheduled: 270 60% 60%;
  --status-completed: 145 63% 42%;
  --status-cancelled: 0 0% 50%;
}

/* --- Light mode --- */
.light {
  --background: 39 38% 85%;
  --foreground: 160 100% 3%;
  --primary: 357 97% 66%;
  --primary-foreground: 0 0% 100%;
  --secondary: 160 100% 3% / 0.045;
  --secondary-foreground: 160 100% 3%;
  --muted: 160 100% 3% / 0.045;
  --muted-foreground: 160 100% 3% / 0.55;
  --accent: 160 100% 3% / 0.045;
  --accent-foreground: 160 100% 3%;
  --destructive: 357 97% 66%;
  --destructive-foreground: 0 0% 100%;
  --border: 160 100% 3% / 0.16;
  --input: 160 100% 3% / 0.16;
  --ring: 357 97% 66%;
  --card: 39 38% 85%;
  --card-foreground: 160 100% 3%;
  --popover: 39 38% 85%;
  --popover-foreground: 160 100% 3%;
  --sidebar-background: 39 38% 82%;
  --sidebar-foreground: 160 100% 3%;
  --sidebar-border: 160 100% 3% / 0.1;
  --sidebar-accent: 160 100% 3% / 0.06;
  --sidebar-accent-foreground: 160 100% 3%;
  --sidebar-primary: 357 97% 66%;
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-muted: 160 100% 3% / 0.045;
  --sidebar-muted-foreground: 160 100% 3% / 0.55;
  --sidebar-ring: 357 97% 66%;

  --accent-soft: 355 80% 48%;
  --accent-deep: 355 73% 36%;
  --accent-glow: 357 97% 66% / 0.14;
  --surface: 160 100% 3% / 0.045;
  --line: 160 100% 3% / 0.16;
}

/* Utilities */
.eyebrow {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: hsl(var(--muted-foreground));
  font-weight: 500;
}

.hairline {
  height: 1px;
  background: hsl(var(--line));
  border: 0;
}

/* Selection */
::selection {
  background: hsl(var(--primary));
  color: #fff;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}

/* Global defaults */
* {
  border-color: hsl(var(--border));
}

body {
  font-feature-settings: "ss01", "cv01";
}
```

- [ ] **Step 7: Create `lib/utils.ts`**

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 8: Create root `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "100..900",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Einfach Admin",
  description: "Admin panel for Einfach Design Studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans text-sm text-foreground bg-background antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

> Note: Copy the `GeistVF.woff` font file from the marketing site: `cp /home/jitin/einfach-design-studio/app/fonts/GeistVF.woff /home/jitin/einfach-admin/app/fonts/`

- [ ] **Step 9: Create `.env.local`**

```bash
# Same Supabase project as marketing site
NEXT_PUBLIC_SUPABASE_URL=<same as marketing site>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<same as marketing site>
SUPABASE_SERVICE_ROLE_KEY=<same as marketing site>
```

> Copy values from `/home/jitin/einfach-design-studio/.env.local`

- [ ] **Step 10: Initialize shadcn/ui**

```bash
cd /home/jitin/einfach-admin
npx shadcn@latest init
```

When prompted:
- Style: Default
- Base color: Neutral (we override everything with Einfach tokens)
- CSS variables: Yes

- [ ] **Step 11: Install essential shadcn/ui components**

```bash
cd /home/jitin/einfach-admin
npx shadcn@latest add button input label card table badge dialog dropdown-menu separator sheet sidebar breadcrumb avatar tooltip sonner
```

- [ ] **Step 12: Create theme provider and toggle components**

Create `components/theme-provider.tsx`:
```tsx
"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

Create `components/theme-toggle.tsx` — same 3-state cycle (system → light → dark) with Monitor/Sun/Moon icons from lucide-react. Match the marketing site's toggle behavior exactly.

- [ ] **Step 13: Create Logo component**

Create `components/logo.tsx` — reuse the Einfach monogram + "Einfach." wordmark with accent dot, adapted for sidebar width.

- [ ] **Step 14: Verify the app starts**

```bash
cd /home/jitin/einfach-admin
npm run dev
```

Expected: App starts on localhost:3000, shows empty page with correct background color (#000f08 in dark mode).

- [ ] **Step 15: Commit**

```bash
cd /home/jitin/einfach-admin
git init
git add .
git commit -m "feat: scaffold einfach-admin with Next.js 16, shadcn/ui, and Einfach design tokens"
```

---

### Task 2: Supabase Client Setup

**Files:**
- Create: `lib/supabase/client.ts`
- Create: `lib/supabase/server.ts`
- Create: `lib/supabase/admin.ts`
- Create: `lib/supabase/database.types.ts`

**Interfaces:**
- Produces: `createClient()` (browser), `createClient()` (server), `createAdminClient()` (service role), TypeScript types for all tables

- [ ] **Step 1: Create browser client**

```ts
// lib/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

- [ ] **Step 2: Create server client**

```ts
// lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            try {
              cookieStore.set(name, value, options);
            } catch {
              // Ignored in Server Components
            }
          });
        },
      },
    }
  );
}
```

- [ ] **Step 3: Create admin (service role) client**

```ts
// lib/supabase/admin.ts
import { createClient } from "@supabase/supabase-js";

export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
```

- [ ] **Step 4: Create database types**

Create `lib/supabase/database.types.ts` with TypeScript types for all tables: `consultations`, `profiles`, `consultation_notes`, `consultation_followups`, `activity_log`, `projects`, `services`.

Include the existing `consultations` table schema (from marketing site) plus all new admin tables.

- [ ] **Step 5: Commit**

```bash
git add lib/supabase/
git commit -m "feat: add Supabase client configurations (browser, server, admin)"
```

---

### Task 3: Database Migrations — Profiles & Auth

**Files:**
- Create: `supabase/migrations/001_create_profiles.sql`

**Interfaces:**
- Produces: `profiles` table, `handle_new_user()` trigger, `get_user_role()` function, `is_admin()` function

- [ ] **Step 1: Create profiles migration**

```sql
-- 001_create_profiles.sql

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('owner', 'admin', 'viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Trigger: auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Helper: get current user's role
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Helper: check if current user is admin or owner
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('owner', 'admin')
  )
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- RLS: Users can read their own profile
CREATE POLICY "users_read_own_profile" ON public.profiles
  FOR SELECT TO authenticated
  USING (id = auth.uid());

-- RLS: Admins/owners can read all profiles
CREATE POLICY "admins_read_all_profiles" ON public.profiles
  FOR SELECT TO authenticated
  USING (public.is_admin());

-- RLS: Owners can update any profile (role changes)
CREATE POLICY "owners_update_profiles" ON public.profiles
  FOR UPDATE TO authenticated
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

-- RLS: Users can update their own profile (name, avatar only)
CREATE POLICY "users_update_own_profile" ON public.profiles
  FOR UPDATE TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Updated timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Index
CREATE INDEX idx_profiles_role ON public.profiles(role);
```

- [ ] **Step 2: Run migration against Supabase**

```bash
# Apply via Supabase CLI or directly via SQL editor in Supabase dashboard
# If using Supabase CLI:
cd /home/jitin/einfach-admin
npx supabase db push
```

> If Supabase CLI is not set up, the migration SQL can be run directly in the Supabase SQL editor.

- [ ] **Step 3: Create the first admin user**

Run in Supabase SQL editor after creating a user via Supabase Auth dashboard:
```sql
-- After creating user via Supabase Auth dashboard (email: <admin-email>)
UPDATE public.profiles SET role = 'owner' WHERE email = '<admin-email>';
```

- [ ] **Step 4: Commit**

```bash
git add supabase/
git commit -m "feat: add profiles table with RBAC (owner/admin/viewer roles)"
```

---

### Task 4: Database Migrations — CRM Tables

**Files:**
- Create: `supabase/migrations/002_create_crm_tables.sql`

**Interfaces:**
- Produces: `consultation_notes`, `consultation_followups`, `activity_log` tables with RLS

- [ ] **Step 1: Create CRM tables migration**

```sql
-- 002_create_crm_tables.sql

-- Consultation Notes
CREATE TABLE IF NOT EXISTS public.consultation_notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.consultation_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_notes" ON public.consultation_notes
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_read_notes" ON public.consultation_notes
  FOR SELECT TO authenticated
  USING (true);

CREATE INDEX idx_notes_consultation ON public.consultation_notes(consultation_id);
CREATE INDEX idx_notes_created ON public.consultation_notes(created_at DESC);

-- Consultation Follow-ups
CREATE TABLE IF NOT EXISTS public.consultation_followups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id),
  due_date TIMESTAMPTZ NOT NULL,
  description TEXT,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.consultation_followups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_followups" ON public.consultation_followups
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_read_followups" ON public.consultation_followups
  FOR SELECT TO authenticated
  USING (true);

CREATE INDEX idx_followups_consultation ON public.consultation_followups(consultation_id);
CREATE INDEX idx_followups_due ON public.consultation_followups(due_date) WHERE NOT completed;

-- Activity Log
CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id),
  entity_type TEXT NOT NULL,   -- 'consultation', 'project', 'service', 'user'
  entity_id UUID NOT NULL,
  action TEXT NOT NULL,         -- 'created', 'updated', 'status_changed', 'note_added', 'followup_added', etc.
  details JSONB,               -- { old_status: 'new', new_status: 'contacted', ... }
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_read_activity" ON public.activity_log
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "admins_insert_activity" ON public.activity_log
  FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE INDEX idx_activity_entity ON public.activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_created ON public.activity_log(created_at DESC);

-- Update consultations RLS: add authenticated admin policies
-- (Keep existing anonymous insert and service_role policies)
CREATE POLICY "admins_select_consultations" ON public.consultations
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "admins_update_consultations" ON public.consultations
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_select_consultations" ON public.consultations
  FOR SELECT TO authenticated
  USING (true);
```

- [ ] **Step 2: Run migration**

Apply via Supabase CLI or SQL editor.

- [ ] **Step 3: Commit**

```bash
git add supabase/
git commit -m "feat: add CRM tables (notes, follow-ups, activity log) with RLS"
```

---

### Task 5: Authentication — Middleware & Login Page

**Files:**
- Create: `middleware.ts`
- Create: `app/login/page.tsx`
- Create: `app/auth/callback/route.ts`

**Interfaces:**
- Consumes: `createClient()` from `lib/supabase/server.ts`, `createClient()` from `lib/supabase/client.ts`
- Produces: Auth-protected routes, login page, auth callback handler

- [ ] **Step 1: Create auth middleware**

```ts
// middleware.ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect unauthenticated users to login
  if (
    !user &&
    !request.nextUrl.pathname.startsWith("/login") &&
    !request.nextUrl.pathname.startsWith("/auth")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Redirect authenticated users away from login
  if (user && request.nextUrl.pathname.startsWith("/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

- [ ] **Step 2: Create login page**

Create `app/login/page.tsx` — a centered, standalone login page (no sidebar/topbar):

- Logo (Einfach monogram + "Einfach." wordmark) centered at top
- `bg-surface` card with `border border-border rounded-sm p-8`
- "Sign in to your account" heading (Fraunces, `text-xl font-light`)
- Email input (`.eyebrow` label, Einfach input styling)
- Password input (same styling)
- "Sign in" primary button (accent red, full width)
- Error message area (`text-xs text-primary`)
- Loading state (disabled button + spinner)
- Uses `createClient()` browser client for `signInWithPassword`
- On success: `router.push("/")` + `router.refresh()`

- [ ] **Step 3: Create auth callback route**

```ts
// app/auth/callback/route.ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
```

- [ ] **Step 4: Test login flow**

```bash
npm run dev
```

1. Navigate to `http://localhost:3000` — should redirect to `/login`
2. Enter valid admin credentials — should redirect to `/`
3. Refresh page — should stay on `/` (session persisted)

- [ ] **Step 5: Commit**

```bash
git add middleware.ts app/login/ app/auth/
git commit -m "feat: add Supabase email auth with middleware, login page, and callback"
```

---

### Task 6: Dashboard Shell — Sidebar & Topbar Layout

**Files:**
- Create: `app/(dashboard)/layout.tsx`
- Create: `components/layout/app-sidebar.tsx`
- Create: `components/layout/topbar.tsx`
- Create: `components/layout/breadcrumbs.tsx`
- Create: `components/layout/user-menu.tsx`
- Create: `lib/navigation.ts`

**Interfaces:**
- Consumes: `createClient()` from `lib/supabase/server.ts`, shadcn/ui Sidebar components, Logo, ThemeToggle
- Produces: Authenticated dashboard shell layout with sidebar, topbar, and content area

- [ ] **Step 1: Define navigation structure**

```ts
// lib/navigation.ts
import {
  LayoutDashboard,
  MessageSquareText,
  CalendarClock,
  BarChart3,
  FolderOpen,
  Layers,
  Users,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "Leads",
    items: [
      { title: "All Consultations", href: "/consultations", icon: MessageSquareText },
      { title: "Follow-ups", href: "/follow-ups", icon: CalendarClock },
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Content",
    items: [
      { title: "Projects", href: "/projects", icon: FolderOpen },
      { title: "Services", href: "/services", icon: Layers },
    ],
  },
  {
    label: "Settings",
    items: [
      { title: "Users", href: "/settings/users", icon: Users },
      { title: "Account", href: "/settings", icon: Settings },
    ],
  },
];
```

- [ ] **Step 2: Create sidebar component**

Create `components/layout/app-sidebar.tsx` using shadcn/ui's `Sidebar` primitives:
- Logo at top (monogram + "Einfach." with accent dot)
- Navigation groups with section labels
- Active state: `text-sidebar-primary` (accent red) with `bg-sidebar-accent`
- Theme toggle at bottom
- User info at bottom
- Collapsible via shadcn/ui `SidebarProvider`

- [ ] **Step 3: Create topbar component**

Create `components/layout/topbar.tsx`:
- Height: `h-14`
- Left: `SidebarTrigger` (hamburger) + breadcrumbs
- Right: User menu dropdown (avatar + name, sign out option)
- Border bottom: `border-b border-border`

- [ ] **Step 4: Create breadcrumbs component**

Create `components/layout/breadcrumbs.tsx`:
- Auto-generates from pathname
- Uses shadcn/ui `Breadcrumb` components
- Home → current page hierarchy

- [ ] **Step 5: Create user menu component**

Create `components/layout/user-menu.tsx`:
- shadcn/ui `DropdownMenu` with avatar trigger
- Items: user name/email (display), separator, "Account settings", "Sign out"
- Sign out: calls `supabase.auth.signOut()` then `router.push("/login")`

- [ ] **Step 6: Create dashboard layout**

```tsx
// app/(dashboard)/layout.tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Topbar } from "@/components/layout/topbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Fetch user profile for role and display info
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <SidebarProvider>
      <AppSidebar user={user} profile={profile} />
      <div className="flex-1 flex flex-col min-h-screen">
        <Topbar user={user} profile={profile} />
        <main className="flex-1 px-6 md:px-8 py-6">
          <div className="mx-auto max-w-[1280px]">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
```

- [ ] **Step 7: Create placeholder dashboard page**

```tsx
// app/(dashboard)/page.tsx
export default function DashboardPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-light tracking-tight">
        Dashboard
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Welcome to Einfach Admin.
      </p>
    </div>
  );
}
```

- [ ] **Step 8: Test dashboard shell**

```bash
npm run dev
```

1. Login → should see sidebar + topbar + "Dashboard" heading
2. Sidebar navigation should highlight current page
3. Theme toggle should work (system → light → dark)
4. User menu should show sign out option
5. Mobile: sidebar should collapse, hamburger should toggle overlay

- [ ] **Step 9: Commit**

```bash
git add app/(dashboard)/ components/layout/ lib/navigation.ts
git commit -m "feat: add dashboard shell with sidebar, topbar, breadcrumbs, and user menu"
```

---

### Task 7: Consultations Data Table

**Files:**
- Create: `app/(dashboard)/consultations/page.tsx`
- Create: `components/consultations/columns.tsx`
- Create: `components/consultations/data-table.tsx`
- Create: `components/consultations/data-table-toolbar.tsx`
- Create: `components/consultations/status-badge.tsx`
- Create: `lib/queries/consultations.ts`

**Interfaces:**
- Consumes: `createClient()` from `lib/supabase/server.ts`, shadcn/ui Table + Badge, TanStack Table
- Produces: Full consultations list page with sortable, filterable, paginated data table

- [ ] **Step 1: Install TanStack Table**

```bash
npm install @tanstack/react-table
```

- [ ] **Step 2: Create consultation queries**

```ts
// lib/queries/consultations.ts
import { createClient } from "@/lib/supabase/server";

export async function getConsultations() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getConsultationById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("consultations")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function updateConsultationStatus(id: string, status: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("consultations")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw error;
}
```

- [ ] **Step 3: Create status badge component**

```tsx
// components/consultations/status-badge.tsx
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusConfig = {
  new:       { label: "New",       className: "bg-[hsl(210_100%_56%/0.15)] text-[hsl(210_100%_56%)] border-transparent" },
  contacted: { label: "Contacted", className: "bg-[hsl(35_92%_55%/0.15)] text-[hsl(35_92%_55%)] border-transparent" },
  scheduled: { label: "Scheduled", className: "bg-[hsl(270_60%_60%/0.15)] text-[hsl(270_60%_60%)] border-transparent" },
  completed: { label: "Completed", className: "bg-[hsl(145_63%_42%/0.15)] text-[hsl(145_63%_42%)] border-transparent" },
  cancelled: { label: "Cancelled", className: "bg-muted/30 text-muted-foreground border-transparent" },
} as const;

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status as keyof typeof statusConfig] ?? statusConfig.new;
  return (
    <Badge variant="outline" className={cn("rounded-sm text-xs", config.className)}>
      {config.label}
    </Badge>
  );
}
```

- [ ] **Step 4: Create TanStack Table column definitions**

Create `components/consultations/columns.tsx` with columns:
- Checkbox (selection)
- Name (sortable, with email shown below in muted text)
- Phone
- Source (badge: "Modal" or "Contact")
- Project Type
- Status (StatusBadge, with inline dropdown to change status)
- Date (formatted with date-fns: `formatDistanceToNow`)
- Actions (dropdown: View, Change status, Delete)

- [ ] **Step 5: Create DataTable component**

Create `components/consultations/data-table.tsx` — a reusable data table using TanStack Table with:
- Column sorting (click headers)
- Row selection (checkboxes)
- Pagination (10/25/50 per page)
- Column visibility toggle
- Styled with shadcn/ui Table components
- Einfach-themed: muted headers, hover rows, proper spacing

- [ ] **Step 6: Create DataTable toolbar**

Create `components/consultations/data-table-toolbar.tsx`:
- Global search input (filters name/email)
- Status filter dropdown (multi-select)
- Source filter dropdown (Modal / Contact)
- Date range filter
- Column visibility toggle
- Clear filters button
- Export button (CSV download)

- [ ] **Step 7: Create consultations page**

```tsx
// app/(dashboard)/consultations/page.tsx
import { getConsultations } from "@/lib/queries/consultations";
import { columns } from "@/components/consultations/columns";
import { DataTable } from "@/components/consultations/data-table";

export default async function ConsultationsPage() {
  const consultations = await getConsultations();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-light tracking-tight">
          Consultations
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          All consultation requests from the website.
        </p>
      </div>

      <DataTable columns={columns} data={consultations} />
    </div>
  );
}
```

- [ ] **Step 8: Test consultations page**

```bash
npm run dev
```

1. Navigate to `/consultations`
2. Table should show existing consultation data from Supabase
3. Sorting, filtering, pagination should work
4. Status badges should be color-coded
5. Empty state should show if no data

- [ ] **Step 9: Commit**

```bash
git add app/(dashboard)/consultations/ components/consultations/ lib/queries/
git commit -m "feat: add consultations data table with sorting, filtering, and pagination"
```

---

### Task 8: Dashboard Home — KPI Cards & Recent Activity

**Files:**
- Create: `app/(dashboard)/page.tsx` (update existing placeholder)
- Create: `components/dashboard/kpi-card.tsx`
- Create: `components/dashboard/recent-consultations.tsx`
- Create: `lib/queries/dashboard.ts`

**Interfaces:**
- Consumes: `createClient()` from `lib/supabase/server.ts`
- Produces: Dashboard home page with KPI cards and recent activity table

- [ ] **Step 1: Create dashboard queries**

```ts
// lib/queries/dashboard.ts
import { createClient } from "@/lib/supabase/server";

export async function getDashboardStats() {
  const supabase = await createClient();

  // Total consultations
  const { count: total } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true });

  // New this week
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const { count: newThisWeek } = await supabase
    .from("consultations")
    .select("*", { count: "exact", head: true })
    .gte("created_at", weekAgo.toISOString());

  // By status
  const { data: byStatus } = await supabase
    .from("consultations")
    .select("status");

  // Recent 5
  const { data: recent } = await supabase
    .from("consultations")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  // Pending follow-ups
  const { count: pendingFollowups } = await supabase
    .from("consultation_followups")
    .select("*", { count: "exact", head: true })
    .eq("completed", false)
    .lte("due_date", new Date().toISOString());

  return { total, newThisWeek, byStatus, recent, pendingFollowups };
}
```

- [ ] **Step 2: Create KPI card component**

```tsx
// components/dashboard/kpi-card.tsx
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
}

export function KPICard({ title, value, description, icon: Icon, trend }: KPICardProps) {
  return (
    <Card className="rounded-sm border border-border p-6">
      <div className="flex items-center justify-between">
        <p className="eyebrow">{title}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-3 font-display text-3xl font-light tracking-tight">
        {value}
      </p>
      {(description || trend) && (
        <p className="mt-1 text-xs text-muted-foreground">
          {trend && (
            <span className={cn(
              "font-medium",
              trend.isPositive ? "text-[hsl(var(--status-completed))]" : "text-primary"
            )}>
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
            </span>
          )}{" "}
          {description}
        </p>
      )}
    </Card>
  );
}
```

- [ ] **Step 3: Create recent consultations component**

A compact table showing the 5 most recent consultation submissions with: name, source badge, status badge, and relative time.

- [ ] **Step 4: Update dashboard page**

Update `app/(dashboard)/page.tsx` to show:
- 4 KPI cards in a grid: Total Leads, New This Week, Completed, Overdue Follow-ups
- "Recent Consultations" section below with the compact table
- "View all" link to `/consultations`

- [ ] **Step 5: Test dashboard**

Verify KPI cards show correct counts and recent activity renders properly.

- [ ] **Step 6: Commit**

```bash
git add app/(dashboard)/page.tsx components/dashboard/ lib/queries/dashboard.ts
git commit -m "feat: add dashboard home with KPI cards and recent consultations"
```

---

# Phase 2: Lead Detail & CRM Features

---

### Task 9: Lead Detail Page

**Files:**
- Create: `app/(dashboard)/consultations/[id]/page.tsx`
- Create: `components/consultations/lead-detail.tsx`
- Create: `components/consultations/notes-timeline.tsx`
- Create: `components/consultations/add-note-form.tsx`
- Create: `components/consultations/followup-form.tsx`
- Create: `components/consultations/followup-list.tsx`
- Create: `components/consultations/status-select.tsx`
- Create: `lib/queries/notes.ts`
- Create: `lib/queries/followups.ts`
- Create: `lib/actions/consultations.ts`

**Interfaces:**
- Consumes: `getConsultationById()`, Supabase client, shadcn/ui components
- Produces: Full lead detail page with info card, status management, notes timeline, follow-up tracking

- [ ] **Step 1: Create server actions for consultations**

Create `lib/actions/consultations.ts` with server actions:
- `updateStatus(id, newStatus)` — updates status + creates activity log entry
- `addNote(consultationId, content)` — inserts note + activity log
- `addFollowup(consultationId, dueDate, description)` — inserts follow-up + activity log
- `completeFollowup(followupId)` — marks follow-up as completed
- `deleteConsultation(id)` — deletes consultation (owner only)

- [ ] **Step 2: Create queries for notes and follow-ups**

Create `lib/queries/notes.ts` and `lib/queries/followups.ts` with functions to fetch notes and follow-ups for a consultation, including author profile info (join).

- [ ] **Step 3: Create lead detail component**

Two-column layout:
- **Left (60%):** Lead info card (name, email, phone, project type, description, source, created date, updated date) + status dropdown to change status inline
- **Right (40%):** Notes timeline + follow-ups list

- [ ] **Step 4: Create notes timeline**

Chronological list of notes, each showing: author name, timestamp (relative), content. Most recent at top. "Add note" form at top with textarea and submit button.

- [ ] **Step 5: Create follow-up components**

Follow-up list showing: due date, description, status (pending/completed/overdue), complete button. "Add follow-up" form with date picker and description input. Overdue follow-ups highlighted with accent red.

- [ ] **Step 6: Create the lead detail page**

```tsx
// app/(dashboard)/consultations/[id]/page.tsx
import { getConsultationById } from "@/lib/queries/consultations";
import { getNotesForConsultation } from "@/lib/queries/notes";
import { getFollowupsForConsultation } from "@/lib/queries/followups";
import { LeadDetail } from "@/components/consultations/lead-detail";
import { notFound } from "next/navigation";

export default async function ConsultationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [consultation, notes, followups] = await Promise.all([
    getConsultationById(id).catch(() => null),
    getNotesForConsultation(id),
    getFollowupsForConsultation(id),
  ]);

  if (!consultation) notFound();

  return <LeadDetail consultation={consultation} notes={notes} followups={followups} />;
}
```

- [ ] **Step 7: Test lead detail page**

Navigate to `/consultations/<id>`. Verify info displays, status can be changed, notes can be added, follow-ups can be created and completed.

- [ ] **Step 8: Commit**

```bash
git add app/(dashboard)/consultations/[id]/ components/consultations/ lib/queries/ lib/actions/
git commit -m "feat: add lead detail page with notes, follow-ups, and status management"
```

---

### Task 10: Follow-ups Overview Page

**Files:**
- Create: `app/(dashboard)/follow-ups/page.tsx`
- Create: `lib/queries/followups.ts` (extend)

**Interfaces:**
- Consumes: Supabase client, follow-ups queries
- Produces: Dedicated follow-ups page with overdue/upcoming sections

- [ ] **Step 1: Create follow-ups page**

Shows all follow-ups grouped by:
1. **Overdue** (past due, not completed) — highlighted with red accent
2. **Today** — highlighted
3. **Upcoming** (next 7 days)
4. **Completed** (collapsible, muted)

Each follow-up shows: consultation name (linked), due date, description, complete button.

- [ ] **Step 2: Test follow-ups page**

- [ ] **Step 3: Commit**

```bash
git add app/(dashboard)/follow-ups/ lib/queries/followups.ts
git commit -m "feat: add follow-ups overview page with overdue/upcoming grouping"
```

---

# Phase 3: Analytics Dashboard

---

### Task 11: Analytics Page

**Files:**
- Create: `app/(dashboard)/analytics/page.tsx`
- Create: `components/analytics/kpi-card.tsx` (reuse from dashboard)
- Create: `components/analytics/lead-trend-chart.tsx`
- Create: `components/analytics/source-chart.tsx`
- Create: `components/analytics/type-chart.tsx`
- Create: `components/analytics/status-funnel.tsx`
- Create: `components/analytics/date-range-picker.tsx`
- Create: `lib/queries/analytics.ts`

**Interfaces:**
- Consumes: Supabase client, Recharts
- Produces: Full analytics dashboard with charts and date range filtering

- [ ] **Step 1: Create analytics queries**

```ts
// lib/queries/analytics.ts
// Queries for:
// - Lead trend (count per week/month over last 6 months)
// - Source breakdown (modal vs contact)
// - Project type distribution
// - Status funnel (counts per status)
// - Average response time (new → contacted)
// - Conversion rate (new → scheduled/completed)
```

- [ ] **Step 2: Create date range picker**

Using shadcn/ui Calendar + Popover:
- Preset buttons: Last 7 days, 30 days, 90 days, This year
- Custom range with calendar picker
- Returns `{ from: Date, to: Date }`

- [ ] **Step 3: Create lead trend chart**

Recharts `AreaChart` showing leads per week over selected date range. Styled with Einfach chart colors.

- [ ] **Step 4: Create source breakdown chart**

Recharts `PieChart` / `DonutChart` — modal vs contact form submissions.

- [ ] **Step 5: Create project type distribution chart**

Recharts horizontal `BarChart` — count per project type.

- [ ] **Step 6: Create status funnel**

Recharts stacked bar or funnel showing: New → Contacted → Scheduled → Completed.

- [ ] **Step 7: Assemble analytics page**

Layout:
- Date range picker at top right
- KPI cards row (total, new, conversion rate, avg response time)
- Lead trend chart (full width)
- 2-column grid: Source breakdown + Type distribution
- Status funnel

- [ ] **Step 8: Test analytics page**

- [ ] **Step 9: Commit**

```bash
git add app/(dashboard)/analytics/ components/analytics/ lib/queries/analytics.ts
git commit -m "feat: add analytics dashboard with trend charts, source breakdown, and status funnel"
```

---

# Phase 4: Project Portfolio CMS

---

### Task 12: Database Migration — Projects & Services Tables

**Files:**
- Create: `supabase/migrations/003_create_cms_tables.sql`

**Interfaces:**
- Produces: `projects` and `services` tables with RLS, storage policies

- [ ] **Step 1: Create CMS tables migration**

```sql
-- 003_create_cms_tables.sql

-- Projects table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Residential', 'Commercial', 'Workplaces')),
  year TEXT NOT NULL,
  location TEXT NOT NULL,
  summary TEXT NOT NULL,
  hero_text TEXT,
  description TEXT,
  image_url TEXT,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  tags TEXT[] DEFAULT '{}',
  process_phases JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Admins can do everything
CREATE POLICY "admins_all_projects" ON public.projects
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Public can read published projects (for marketing site to fetch from Supabase)
CREATE POLICY "public_read_published_projects" ON public.projects
  FOR SELECT TO anon
  USING (status = 'published');

CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_sort ON public.projects(sort_order);
CREATE INDEX idx_projects_slug ON public.projects(slug);

-- Updated timestamp trigger
CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Services table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  details TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_services" ON public.services
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "public_read_active_services" ON public.services
  FOR SELECT TO anon
  USING (is_active = TRUE);

CREATE INDEX idx_services_sort ON public.services(sort_order);

CREATE TRIGGER services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Storage policies for project images
-- (Assumes 'media' bucket already exists from marketing site setup)
CREATE POLICY "admins_upload_media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

CREATE POLICY "admins_update_media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());

CREATE POLICY "admins_delete_media" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());
```

- [ ] **Step 2: Run migration**

- [ ] **Step 3: Update database types**

Regenerate or manually update `lib/supabase/database.types.ts` to include `projects` and `services` tables.

- [ ] **Step 4: Commit**

```bash
git add supabase/ lib/supabase/database.types.ts
git commit -m "feat: add projects and services CMS tables with RLS and storage policies"
```

---

### Task 13: Projects List & CRUD

**Files:**
- Create: `app/(dashboard)/projects/page.tsx`
- Create: `app/(dashboard)/projects/new/page.tsx`
- Create: `app/(dashboard)/projects/[id]/edit/page.tsx`
- Create: `components/projects/project-form.tsx`
- Create: `components/projects/image-upload.tsx`
- Create: `components/projects/gallery-manager.tsx`
- Create: `lib/queries/projects.ts`
- Create: `lib/actions/projects.ts`

**Interfaces:**
- Consumes: Supabase client + Storage, shadcn/ui components
- Produces: Full project CRUD with image upload

- [ ] **Step 1: Create project queries and actions**

Queries: `getProjects()`, `getProjectById()`, `getProjectBySlug()`
Actions: `createProject()`, `updateProject()`, `deleteProject()`, `reorderProjects()`

- [ ] **Step 2: Create image upload component**

Drag-and-drop zone using native HTML5 drag events:
- Drop zone with dashed border, icon, and helper text
- File input fallback
- Preview with progress bar during upload
- Upload to Supabase Storage `media/projects/<slug>/` path
- Returns public URL on success
- Max file size validation (5MB)
- Accepted formats: jpg, png, webp, avif

- [ ] **Step 3: Create gallery manager component**

For managing multiple project gallery images:
- Grid of thumbnail previews
- Drag-and-drop reordering (native HTML5 drag)
- Delete individual images
- Add more images button
- Alt text input for each image
- Stores as JSONB array: `[{ url, alt, order }]`

- [ ] **Step 4: Create project form**

Full form for creating/editing projects:
- Title input
- Slug input (auto-generated from title, editable)
- Category dropdown (Residential / Commercial / Workplaces)
- Year input
- Location input
- Summary textarea
- Hero text textarea
- Description textarea (markdown supported)
- Tags input (comma-separated)
- Cover image upload (single image)
- Gallery images (gallery manager)
- Process phases (dynamic list of title + description pairs, add/remove)
- Status toggle (Draft / Published)
- Save + Cancel buttons

- [ ] **Step 5: Create projects list page**

Table or card grid showing all projects:
- Thumbnail, title, category, year, status badge (Draft/Published), actions
- "New Project" button in page header
- Sortable by title, date, status
- Filter by category, status

- [ ] **Step 6: Create new project page**

Renders the project form in create mode.

- [ ] **Step 7: Create edit project page**

Fetches existing project data and renders the form in edit mode.

- [ ] **Step 8: Test full project CRUD flow**

Create → Edit → Publish → Verify images upload to Supabase Storage → Delete

- [ ] **Step 9: Commit**

```bash
git add app/(dashboard)/projects/ components/projects/ lib/queries/projects.ts lib/actions/projects.ts
git commit -m "feat: add project portfolio CMS with image upload and gallery management"
```

---

# Phase 5: Services Management

---

### Task 14: Services CRUD

**Files:**
- Create: `app/(dashboard)/services/page.tsx`
- Create: `components/services/service-form.tsx`
- Create: `components/services/service-list.tsx`
- Create: `lib/queries/services.ts`
- Create: `lib/actions/services.ts`

**Interfaces:**
- Consumes: Supabase client, shadcn/ui components
- Produces: Services management page with inline editing and reordering

- [ ] **Step 1: Create service queries and actions**

Queries: `getServices()`
Actions: `createService()`, `updateService()`, `deleteService()`, `reorderServices()`

- [ ] **Step 2: Create service form**

Dialog-based form (modal) for creating/editing services:
- Title input
- Description textarea
- Icon picker (dropdown of Lucide icon names)
- Details list (dynamic add/remove text inputs)
- Active toggle
- Save button

- [ ] **Step 3: Create services list page**

Reorderable list of services:
- Each item shows: icon, title, description preview, active status, drag handle, edit/delete actions
- "Add Service" button in page header
- Drag-and-drop reordering (HTML5 drag)
- Click to edit (opens form dialog)
- Delete with confirmation dialog

- [ ] **Step 4: Test services CRUD**

Create → Edit → Reorder → Deactivate → Delete

- [ ] **Step 5: Commit**

```bash
git add app/(dashboard)/services/ components/services/ lib/queries/services.ts lib/actions/services.ts
git commit -m "feat: add services management with inline editing and drag-and-drop reordering"
```

---

# Phase 6: User & Role Management

---

### Task 15: User Management

**Files:**
- Create: `app/(dashboard)/settings/page.tsx`
- Create: `app/(dashboard)/settings/users/page.tsx`
- Create: `components/settings/user-table.tsx`
- Create: `components/settings/invite-form.tsx`
- Create: `components/settings/account-form.tsx`
- Create: `lib/queries/users.ts`
- Create: `lib/actions/users.ts`

**Interfaces:**
- Consumes: Supabase Admin client (service role), shadcn/ui components
- Produces: User management page (owner only) and account settings page

- [ ] **Step 1: Create user queries and actions**

Queries: `getProfiles()` (all users)
Actions:
- `inviteUser(email, role)` — uses Supabase Admin API `auth.admin.inviteUserByEmail()`
- `updateUserRole(userId, role)` — updates profile role (owner only)
- `removeUser(userId)` — deletes auth user + profile (owner only)

These actions must use the **service role client** (`createAdminClient()`).

- [ ] **Step 2: Create user table**

Table showing all admin users:
- Name, Email, Role (badge), Last Sign In, Actions
- Role dropdown (owner can change roles)
- Remove user button with confirmation
- Current user cannot remove themselves or change their own role

- [ ] **Step 3: Create invite form**

Dialog form for inviting new admin users:
- Email input
- Role dropdown (Admin / Viewer — only owner can set Owner)
- "Send Invite" button
- Uses Supabase `auth.admin.inviteUserByEmail()` which sends an email
- Success toast: "Invitation sent to user@example.com"

- [ ] **Step 4: Create account settings page**

```tsx
// app/(dashboard)/settings/page.tsx
```

Self-service account settings:
- Full name input (editable)
- Email (display only)
- Role (display only)
- Change password (current + new + confirm)
- Theme preference (shown but already handled by toggle)
- Save button

- [ ] **Step 5: Create users management page**

```tsx
// app/(dashboard)/settings/users/page.tsx
```

Only accessible to users with `owner` role. Non-owners see "Access denied" message.

- [ ] **Step 6: Add role guard**

Create a reusable guard component that checks user role and shows appropriate access denied state for non-authorized users.

- [ ] **Step 7: Test user management**

1. As owner: invite a new user → check email delivery
2. As owner: change user role
3. As admin: verify cannot access user management
4. As viewer: verify read-only access

- [ ] **Step 8: Commit**

```bash
git add app/(dashboard)/settings/ components/settings/ lib/queries/users.ts lib/actions/users.ts
git commit -m "feat: add user management (invite, role changes) and account settings"
```

---

### Task 16: Final Polish & Production Readiness

**Files:**
- Modify: Various files for polish
- Create: `app/not-found.tsx`
- Create: `app/(dashboard)/loading.tsx`

**Interfaces:**
- Produces: Loading states, error states, 404 page, meta tags, final QA

- [ ] **Step 1: Add loading states**

Create `app/(dashboard)/loading.tsx` with skeleton loaders matching each page's layout. Use `animate-pulse` on `bg-muted` elements.

- [ ] **Step 2: Add error boundaries**

Create `app/(dashboard)/error.tsx` with a clean error display and retry button.

- [ ] **Step 3: Add 404 page**

Create `app/not-found.tsx` — matches the Einfach design language (centered, Fraunces heading, muted description, "Go home" button).

- [ ] **Step 4: Add proper metadata to all pages**

Each page should export `metadata` with proper `title` and `description`.

- [ ] **Step 5: Test complete flow end-to-end**

1. Login → Dashboard → Consultations → Lead Detail → Add note → Add follow-up
2. Follow-ups page → Complete a follow-up
3. Analytics → Change date range → Verify charts
4. Projects → Create → Upload images → Publish → Edit → Delete
5. Services → Create → Reorder → Edit → Deactivate
6. Settings → Update name → Change password
7. Users (as owner) → Invite → Change role → Remove
8. Theme toggle: dark → light → system on every page
9. Mobile responsiveness on all pages

- [ ] **Step 6: Build verification**

```bash
cd /home/jitin/einfach-admin
npm run build
```

Expected: Build completes with no errors.

- [ ] **Step 7: Final commit**

```bash
git add .
git commit -m "feat: add loading states, error boundaries, 404, and metadata"
```

---

## Deployment Notes

### Vercel Setup

1. Create a new Vercel project pointing to the `einfach-admin` repo
2. Add environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
3. Configure custom domain: `admin.einfachdesignstudio.com`
4. DNS: Add CNAME record for `admin` pointing to `cname.vercel-dns.com`

### Supabase Configuration

1. Add `admin.einfachdesignstudio.com` to Supabase Auth → URL Configuration → Redirect URLs
2. This allows the auth callback to work on the admin domain
3. The marketing site's anonymous insert policies are unaffected

### First Admin User Setup

1. Go to Supabase Dashboard → Authentication → Users
2. Create a new user with email + password
3. Run SQL: `UPDATE public.profiles SET role = 'owner' WHERE email = '<your-email>';`
4. This user can then invite others via the admin panel

---

## Summary

| Phase | Tasks | Key Deliverables |
|---|---|---|
| **Phase 1** | Tasks 1-8 | Scaffolding, auth, leads table, dashboard home |
| **Phase 2** | Tasks 9-10 | Lead detail, notes, follow-ups, CRM |
| **Phase 3** | Task 11 | Analytics dashboard with charts |
| **Phase 4** | Tasks 12-13 | Project portfolio CMS with image upload |
| **Phase 5** | Task 14 | Services management |
| **Phase 6** | Tasks 15-16 | User management, polish, production readiness |
