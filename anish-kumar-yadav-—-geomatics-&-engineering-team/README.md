# Anish Kumar Yadav — Geomatics & Engineering Team Portfolio

A modern, responsive, and deployable web application built for **Anish Kumar Yadav** (Student Sub-Engineer & Future Geomatics Engineer) and his engineering team in Nepal.

---

## 🚀 Key Features

- **Public Website Sections**:
  - **Hero**: Rotating title animation ("Student Sub. Engineer" ↔ "Future Geomatics Engineer"), introduction, contact badges, and action buttons.
  - **About & Vision**: Detail on surveying, spatial data, GIS, total station, UAV photogrammetry, and future career ambition.
  - **Team Members Grid**: 6 team members (Krishana Kumar Sah, Dhiraj Kumar Thakur, Umesh Kumar Chaudhary, Aman Kumar Shah, Bijay Ray, Manish Kumar Yadav) with direct phone, Facebook, WhatsApp links, and modal profile view.
  - **Resources Library**: Searchable and categorized (Notes, PDFs, Books, Articles) study material with public vs admin-only visibility.
  - **Contact Section**: Clickable phone, email, Google Maps location, Facebook, WhatsApp cards, and a direct form that submits confidentially to Supabase.
  - **Privacy Control**: Date of birth (`23 April 2006`) is private by default and can be toggled public/private via the Admin Panel.

- **Admin Panel (`/admin`)**:
  - **Protected Authentication**: Restricted to `anish02210156z@gmail.com`. Passwords are set directly in the Supabase Auth dashboard and never hardcoded in source code.
  - **Dashboard**: Key metrics and quick management modules.
  - **Profile & Home Editor**: Live editing of name, titles, intro narrative, DOB privacy toggle, and contact links.
  - **Team Manager**: Add, edit, reorder, hide/show, upload photo, or delete team members.
  - **Resource Manager**: Upload study notes/PDFs, set category, and control public vs admin-only access.
  - **Images & Files Manager**: Upload assets to Supabase Storage bucket (`portfolio-media`).
  - **Theme & Fonts Customizer**: Adjust accent color, background tone, heading/body fonts, motion intensity, and section visibility.
  - **Contact Submissions**: View private contact inquiries, filter read/unread, mark read/unread, reply via email, and delete with confirm dialogs.

---

## 🛠️ Tech Stack & Netlify Setup

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React icons
- **Animations**: Framer Motion & CSS keyframe animations
- **Backend & Database**: Supabase (PostgreSQL, Row Level Security, Auth, Storage)
- **Deployment Target**: Netlify (Build: `npm run build`, Publish directory: `dist`)

---

## 📁 Project Structure

```
├── .env.example              # Environment variable template
├── netlify.toml              # Netlify build & SPA rewrite rules
├── package.json              # npm scripts and dependencies
├── supabase/
│   └── schema.sql            # PostgreSQL schema, RLS policies & initial seed
├── src/
│   ├── main.tsx              # React entry point
│   ├── App.tsx               # Main application routing & provider
│   ├── index.css             # Tailwind CSS & global styles
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces & types
│   ├── lib/
│   │   ├── initialData.ts    # Initial team, profile & resource data
│   │   └── supabase.ts       # Supabase client & storage fallback handler
│   ├── context/
│   │   └── AppContext.tsx    # State management, auth & storage sync
│   └── components/
│       ├── GeomaticsBackground.tsx  # Coordinate grid & contour patterns
│       ├── Navbar.tsx               # Sticky header & theme toggle
│       ├── Hero.tsx                 # Owner hero section & rotating subtitle
│       ├── AboutVision.tsx          # Engineering skills & vision card
│       ├── Team.tsx                 # Team grid section
│       ├── TeamModal.tsx            # Member detail profile drawer
│       ├── Resources.tsx            # Study library & search filters
│       ├── Contact.tsx              # Contact info & message submission form
│       ├── Footer.tsx               # Footer & copyright
│       └── admin/
│           ├── AdminLayout.tsx          # Admin sidebar wrapper
│           ├── AdminLogin.tsx           # Admin authentication gate
│           ├── AdminDashboard.tsx       # Metrics & quick shortcuts
│           ├── AdminProfileEditor.tsx   # Edit home content & DOB privacy
│           ├── AdminTeamManager.tsx     # Team CRUD & photo upload
│           ├── AdminResourceManager.tsx # Resource CRUD & visibility
│           ├── AdminMessages.tsx        # Contact messages viewer
│           ├── AdminThemeManager.tsx    # Theme & section toggles
│           ├── AdminFilesManager.tsx    # Supabase storage manager
│           └── AdminSettings.tsx       # SQL schema & reset defaults
```

---

## ⚡ Local Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your Supabase project credentials:
   ```env
   VITE_SUPABASE_URL="https://your-project.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-anon-key"
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 🗄️ Supabase Database & Admin Account Setup

1. **Run SQL Schema**:
   - Open your Supabase Dashboard -> **SQL Editor**.
   - Copy the entire contents of `supabase/schema.sql` and click **Run**.
   - This creates all tables (`site_settings`, `team_members`, `resources`, `contact_messages`, `admin_users`), enables Row Level Security (RLS), creates the `is_admin()` helper function, provisions the `portfolio-media` storage bucket, and inserts initial seed data.

2. **Create Administrator Account**:
   - Go to Supabase Dashboard -> **Authentication** -> **Users** -> **Add User**.
   - Email: `anish02210156z@gmail.com`
   - Password: Choose a strong secure password. (Do NOT hard-code password in code/git).
   - Copy the generated User UUID.

3. **Authorize Admin UUID**:
   - Go back to SQL Editor and execute:
     ```sql
     INSERT INTO public.admin_users (id, email, role)
     VALUES ('YOUR_COPIED_USER_UUID', 'anish02210156z@gmail.com', 'administrator');
     ```

---

## 🌐 Netlify Deployment Instructions

1. **Connect Repository to Netlify**:
   - Select your GitHub/GitLab repository on Netlify.

2. **Build Settings** (automatically read from `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Environment Variables on Netlify**:
   - Go to **Site Settings** -> **Build & deploy** -> **Environment variables**.
   - Add:
     - `VITE_SUPABASE_URL` = `https://your-project.supabase.co`
     - `VITE_SUPABASE_ANON_KEY` = `your-anon-key`

4. **Deploy**:
   - Click **Deploy site**. All SPA routes including `/` and `/admin` will automatically route through `dist/index.html`.

---

## ✅ Final Delivery Checklist

- [x] **Public Website**: Hero with rotating subtitles, About/Vision, Team, Resources, Contact.
- [x] **Protected `/admin`**: Accessible via button or `/admin` URL, password verified against Supabase Auth.
- [x] **Team Management**: All 6 required members present with direct phone, FB, WA links and CRUD controls.
- [x] **Storage & Resources**: Upload documents/photos to Supabase `portfolio-media` storage bucket with public vs admin-only access control.
- [x] **Private Messages**: Contact form submits confidentially to Supabase `contact_messages`.
- [x] **Netlify Configuration**: `netlify.toml` configured with SPA fallback redirects.
