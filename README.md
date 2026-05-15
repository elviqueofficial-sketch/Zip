# 🏋️ IronForge Gym — Full Stack Gym Management System

> **Next.js 14 · App Router · Tailwind CSS · Supabase**
> Dark-themed, professional gym website + complete admin panel.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Local Setup](#local-setup)
5. [Supabase Setup](#supabase-setup)
6. [Environment Variables](#environment-variables)
7. [Running the App](#running-the-app)
8. [Pages & Features](#pages--features)
9. [Admin Panel Guide](#admin-panel-guide)
10. [Deploy to Vercel](#deploy-to-vercel)
11. [Customisation Guide](#customisation-guide)

---

## Project Overview

IronForge Gym is a **complete, production-ready** web application with two distinct sections:

| Section | URL | Access |
|---------|-----|--------|
| Public Website | `/` `/plans` `/contact` `/admission` | Everyone |
| Admin Panel | `/admin/*` | Logged-in admin only |

### Key Features
- 🔥 **Blazing dark design** — Bebas Neue font, fire-orange brand palette
- 📱 **Fully responsive** — mobile-first, works on all screen sizes
- 🔐 **Supabase Auth** — secure email/password admin login
- 🗄️ **Supabase Database** — real-time PostgreSQL backend
- 💬 **WhatsApp Reminders** — one-click `wa.me` links for dues
- 📊 **Live Dashboard** — profit, dues, members, enquiries at a glance
- 🔍 **Search & Filter** — members table with sort and plan filter
- ✏️ **Full CRUD** — add, edit, delete members inline

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2 | Framework (App Router) |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| Supabase JS | 2.43 | Auth + Database |
| react-hook-form | 7.51 | Form management |
| react-hot-toast | 2.4 | Toast notifications |
| lucide-react | 0.383 | Icons |

---

## Project Structure

```
ironforge-gym/
│
├── app/
│   ├── (public)/                 # Public website (Navbar + Footer layout)
│   │   ├── layout.tsx            # Shared public layout
│   │   ├── page.tsx              # Home page
│   │   ├── plans/page.tsx        # Membership plans
│   │   ├── contact/page.tsx      # Contact form → Supabase
│   │   └── admission/page.tsx    # Joining form → Supabase
│   │
│   ├── admin/                    # Admin panel (Sidebar layout, auth-guarded)
│   │   ├── layout.tsx            # Admin layout + auth guard
│   │   ├── page.tsx              # Redirect → /admin/dashboard
│   │   ├── login/page.tsx        # Email/password login
│   │   ├── dashboard/page.tsx    # Stats overview
│   │   ├── members/page.tsx      # Members CRUD + search
│   │   ├── enquiries/page.tsx    # Contact form submissions
│   │   ├── admissions/page.tsx   # Joining form submissions
│   │   └── reminders/page.tsx    # WhatsApp due reminders
│   │
│   ├── globals.css               # Global styles + CSS vars + utility classes
│   ├── layout.tsx                # Root layout (fonts, toaster)
│   └── not-found.tsx             # 404 page
│
├── components/
│   ├── public/
│   │   ├── Navbar.tsx            # Sticky glassmorphism navbar
│   │   └── Footer.tsx            # Full footer with links + contact
│   └── admin/
│       ├── AdminSidebar.tsx      # Collapsible sidebar (mobile + desktop)
│       ├── StatCard.tsx          # Reusable dashboard metric card
│       └── MemberModal.tsx       # Add/Edit member modal
│
├── lib/
│   ├── supabase.ts               # Supabase client singleton
│   ├── db.ts                     # All DB helper functions (CRUD)
│   └── auth-context.tsx          # React auth context (useAuth hook)
│
├── utils/
│   └── helpers.ts                # formatDate, formatCurrency, WhatsApp builder, etc.
│
├── public/
│   └── favicon.svg               # Dumbbell favicon
│
├── supabase-schema.sql           # ← Run this in Supabase SQL Editor
├── .env.example                  # Copy to .env.local
├── tailwind.config.js            # Custom colors, fonts, animations
├── next.config.js                # Image domains config
└── tsconfig.json
```

---

## Local Setup

### Prerequisites
- **Node.js** ≥ 18.17 — [nodejs.org](https://nodejs.org)
- **npm** ≥ 9 (comes with Node)
- A **Supabase** account — [supabase.com](https://supabase.com) (free tier works perfectly)

### 1. Clone / download the project

```bash
git clone https://github.com/your-username/ironforge-gym.git
cd ironforge-gym
```

### 2. Install dependencies

```bash
npm install
```

---

## Supabase Setup

### Step 1 — Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Choose a name (e.g. `ironforge-gym`), set a strong DB password, pick your region
3. Wait ~2 minutes for provisioning

### Step 2 — Run the database schema

1. In Supabase Dashboard → **SQL Editor** → **New Query**
2. Copy the entire contents of `supabase-schema.sql`
3. Paste and click **Run**

This creates:
- `members` table with RLS (admin read/write only)
- `enquiries` table (public insert, admin read)
- `admissions` table (public insert, admin read)
- All Row Level Security policies
- 5 demo member rows (delete before production)

### Step 3 — Create the admin user

1. Supabase Dashboard → **Authentication** → **Users** → **Invite User**
2. Enter your admin email (e.g. `admin@ironforge.gym`)
3. Set a password via **Authentication** → **Users** → click the user → **Send password reset** OR use the SQL editor:

```sql
-- Alternative: create admin via SQL (use a real secure password)
-- This uses Supabase's auth.users table
select auth.create_user(
  '{"email": "admin@ironforge.gym", "password": "YourSecurePassword123!", "email_confirm": true}'::jsonb
);
```

### Step 4 — Get your API keys

1. Supabase Dashboard → **Settings** (gear icon) → **API**
2. Copy:
   - **Project URL** → e.g. `https://abcdefgh.supabase.co`
   - **anon / public key** → long JWT string

---

## Environment Variables

```bash
# Copy the example file
cp .env.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key...
```

> ⚠️ **Never commit `.env.local` to git.** It's already in `.gitignore`.

---

## Running the App

```bash
# Development server (with hot reload)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| Plans | http://localhost:3000/plans |
| Join | http://localhost:3000/admission |
| Contact | http://localhost:3000/contact |
| Admin Login | http://localhost:3000/admin/login |
| Dashboard | http://localhost:3000/admin/dashboard |

---

## Pages & Features

### 🌐 Public Website

#### Home Page (`/`)
- **Hero section** — Giant typographic headline, tagline, dual CTA buttons
- **Stats bar** — Member count, years, trainers, transformation rate
- **Features grid** — 6 gym features with icons
- **Trainers section** — 3 trainer cards with bios, certifications, achievements
- **Transformations** — Before/After visual cards with real member results
- **Final CTA** — Bold call-to-action section

#### Plans Page (`/plans`)
- **3 pricing cards** — Monthly Grind (₹1,499), Iron Champion/PT (₹4,999), Zen Warrior/Yoga (₹2,499)
- Featured "most popular" highlight on Iron Champion
- Included/excluded feature lists per plan
- **Add-ons grid** — 6 purchasable extras
- Pre-selects plan when linking from `/plans` → `/admission?plan=personal`

#### Contact Page (`/contact`)
- Contact info cards (phone, address, email, hours)
- **Form** → name, phone, message — validated with react-hook-form
- On submit: saves to Supabase `enquiries` table
- Success state with confirmation message

#### Admission Page (`/admission`)
- **Digital joining form** — name, age, phone, address, plan
- Pre-selects plan from URL param (`?plan=monthly`)
- On submit: saves to Supabase `admissions` table
- Personalised success message with member's first name

---

## Admin Panel Guide

### Login (`/admin/login`)
- Email + password authentication via Supabase Auth
- Show/hide password toggle
- Redirects to dashboard on success

### Dashboard (`/admin/dashboard`)
Fetches live data and shows 6 metric cards:

| Card | Calculation |
|------|------------|
| Total Profit | 65% of total collection (estimated) |
| Total Collection | Sum of all `fees_paid` |
| Total Members | Count of all members |
| Active Members | Members where `due_date ≥ today` |
| Total Dues | Sum of all `due_amount` |
| Total Enquiries | Count of enquiries table |

### Members (`/admin/members`)
Full Excel-like management:
- **Search** by name or phone number
- **Filter** by plan
- **Sort** by plan, fees paid, due amount, due date (click column headers)
- **Add member** — modal form
- **Edit member** — pre-filled modal
- **Delete member** — with confirmation dialog
- **WhatsApp button** — appears only for members with dues > 0

### WhatsApp Reminders (`/admin/reminders`)
- Lists only members with outstanding dues
- Checkbox multi-select (Select All toggle)
- "Send to Selected" opens a WhatsApp tab per member with 600ms delay
- Individual "WhatsApp" button per row
- Pre-built message template with name, amount, due date

### Enquiries (`/admin/enquiries`)
- Expandable accordion rows (click to read full message)
- Quick-dial `tel:` link
- WhatsApp reply link (pre-filled greeting)

### Admissions (`/admin/admissions`)
- Table of all joining form submissions
- Search + plan filter
- Shows name, age, phone, address, plan, date applied

---

## Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login
vercel login

# Deploy from project root
vercel

# Follow prompts, then for production:
vercel --prod
```

### Option B — GitHub Integration

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Next.js — click **Deploy**

### Step 2 — Add environment variables in Vercel

In Vercel Dashboard → your project → **Settings** → **Environment Variables**:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project-id.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...your-anon-key` |

Set for **Production**, **Preview**, and **Development** environments.

### Step 3 — Redeploy

After adding env vars:
```bash
vercel --prod
```
Or trigger a redeploy from the Vercel dashboard.

### Step 4 — Update Supabase allowed URLs (if needed)

In Supabase → **Authentication** → **URL Configuration**:
- **Site URL**: `https://your-app.vercel.app`
- **Redirect URLs**: `https://your-app.vercel.app/**`

---

## Customisation Guide

### Changing Gym Name / Branding
- `components/public/Navbar.tsx` — logo + name
- `components/public/Footer.tsx` — contact info, social links
- `app/layout.tsx` — `<title>` and meta description
- `app/(public)/page.tsx` — hero content, trainer bios, stats

### Changing Colors
Edit `tailwind.config.js` → `theme.extend.colors.fire` for the brand orange.
Or override CSS variables in `app/globals.css`:
```css
:root {
  --color-fire: #your-color;
}
```

### Changing Membership Plans
Edit the `plans` array in `app/(public)/plans/page.tsx`.
Update the `PLANS` array in `app/(public)/admission/page.tsx` and
`components/admin/MemberModal.tsx` to match.

### Adding More Admin Pages
1. Create `app/admin/your-page/page.tsx`
2. Add the route to `navItems` in `components/admin/AdminSidebar.tsx`

### Changing the WhatsApp Message Template
Edit `buildReminderMessage()` in `utils/helpers.ts`.

---

## Database Schema Reference

### `members`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Auto-generated primary key |
| name | text | Full name |
| phone | text | 10-digit mobile |
| plan | text | Plan name |
| fees_paid | numeric | Total fees collected |
| due_amount | numeric | Outstanding balance |
| due_date | date | Next payment due |
| joined_at | timestamptz | Auto-set on insert |

### `enquiries`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Auto-generated |
| name | text | From contact form |
| phone | text | |
| message | text | |
| created_at | timestamptz | Auto-set |

### `admissions`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Auto-generated |
| name | text | From joining form |
| age | integer | |
| phone | text | |
| address | text | |
| plan | text | monthly / personal / yoga |
| created_at | timestamptz | Auto-set |

---

## Security Notes

- **Row Level Security** is enabled on all tables
- Public users can only **INSERT** enquiries and admissions
- Only **authenticated** Supabase users can read/write members
- The anon key is safe to expose in the browser (it's rate-limited and RLS-protected)
- Never use the `service_role` key in frontend code

---

## License

MIT — free to use and modify for personal or commercial projects.

---

Built with 🔥 by IronForge Gym Team
