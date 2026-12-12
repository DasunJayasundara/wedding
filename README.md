# 💍 Nethmi & Dasun — Wedding Invitation Platform

A premium, traditional Sri Lankan Kandyan-themed digital wedding invitation platform with personalized guest invitations, RSVP management, WhatsApp sharing, and an admin dashboard.

---

## Features

- **Envelope animation** — guests tap to open their personalized invitation
- **Personalized invitations** — unique URL per guest/family with custom greeting
- **RSVP system** — attendance confirmation with guest count enforcement
- **Countdown timer** — live countdown to the wedding day
- **Google Maps** — embedded venue map with directions
- **Admin dashboard** — full guest management, stats, CSV import/export
- **WhatsApp sharing** — one-click share with pre-filled personalized message
- **Email notifications** — RSVP alerts sent to the couple via Resend
- **Add to Calendar** — Google Calendar and .ics download
- **Mobile-first** — optimized for WhatsApp link opens on mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend + API | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Database | Supabase (PostgreSQL) |
| Auth | JWT via `jose` |
| Email | Resend |
| Hosting | Vercel |

---

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free project
2. Open the **SQL Editor** and run the contents of `supabase/schema.sql`
3. Copy your project URL and keys from **Settings → API**

### 2. Configure Environment Variables

Copy `.env.local` and fill in your values:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

RESEND_API_KEY=re_your_resend_key
NOTIFICATION_EMAIL=your@email.com

ADMIN_PASSWORD=your_secure_password
JWT_SECRET=a_very_long_random_string_at_least_32_chars

NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_key
```

### 3. Set Up Resend (Email Notifications)

1. Sign up at [resend.com](https://resend.com) — free tier: 3,000 emails/month
2. Create an API key
3. Add your domain or use the sandbox sender for testing

### 4. Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo to Vercel and add environment variables in the Vercel dashboard.

---

## Admin Dashboard

Access at: `https://your-domain.com/admin/login`

Default password is set via `ADMIN_PASSWORD` environment variable.

### Managing Guests

1. **Add Guest** — click "+ Add Guest", enter name, max guests, phone number
2. **Import CSV** — use the Import tab, download the template first
3. **Share Invitation** — click 📱 WA button to open WhatsApp with pre-filled message
4. **Copy Link** — click 🔗 Copy to copy the invitation URL
5. **Export** — click "Export CSV" to download all RSVPs

### CSV Import Format

```csv
name,max_guests,phone,custom_message
Kasun Perera & Family,4,+94771234567,
Nimal Silva,2,+94712345678,
```

---

## Guest Experience

1. Guest receives WhatsApp message with their unique link
2. Opens link → sees envelope animation with their name
3. Taps envelope → invitation card reveals
4. Reads personalized invitation, views ceremony details
5. Views venue on Google Maps
6. Submits RSVP (system enforces max guest count)
7. Receives confirmation screen + Add to Calendar option
8. Couple receives email notification instantly

---

## Invitation URLs

Each guest gets a unique URL:
```
https://your-domain.com/invite/abc123xyz456
```

URLs are:
- 16-character random alphanumeric tokens
- Not indexed by search engines (`noindex` header)
- Deactivatable from the admin dashboard
- Regeneratable (old link becomes invalid)

---

## WhatsApp Sharing

### Manual (Default — No API needed)
Click the 📱 WA button next to any guest. WhatsApp opens with a pre-filled message including their personalized link. You send it manually.

### Automated (Optional — Requires WhatsApp Business API)
Add to `.env.local`:
```
WHATSAPP_API_TOKEN=your_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
```
Requires a Meta Business account and approved message template named `wedding_invitation`.

---

## Costs (Estimated)

| Service | Free Tier | Paid |
|---|---|---|
| Vercel | 100GB bandwidth/month | $20/month Pro |
| Supabase | 500MB DB, 2GB bandwidth | $25/month Pro |
| Resend | 3,000 emails/month | $20/month |
| Google Maps | $200 credit/month | Pay per use |
| WhatsApp Business API | — | ~$0.005–0.09 per message |

**For a wedding with ~200 guests, total cost is likely $0 (free tiers are sufficient).**

---

## Security

- Admin protected by JWT cookie (httpOnly, secure)
- Guest tokens are cryptographically random (nanoid)
- All guest data access via Supabase service role (server-side only)
- Row Level Security enabled on all tables
- Invitation pages not indexed by search engines
- Guest count limits enforced server-side

---

## Project Structure

```
src/
├── app/
│   ├── invite/[token]/     # Guest invitation page
│   ├── admin/
│   │   ├── login/          # Admin login
│   │   └── dashboard/      # Admin dashboard
│   └── api/
│       ├── auth/           # Login/logout
│       ├── guests/         # Guest CRUD + import
│       ├── rsvp/           # RSVP submission
│       ├── notifications/  # Stats
│       ├── export/         # CSV export
│       └── settings/       # Wedding settings
├── components/
│   ├── invitation/         # Envelope, card, RSVP form, venue, countdown
│   └── admin/              # Stats cards, guest table, forms, import
├── lib/
│   ├── supabase.ts         # DB client
│   ├── auth.ts             # JWT auth
│   ├── email.ts            # Resend notifications
│   ├── whatsapp.ts         # WhatsApp sharing
│   ├── tokens.ts           # Token generation
│   └── invite-url.ts       # URL helper
└── types/index.ts          # TypeScript types
supabase/
└── schema.sql              # Database schema
```
