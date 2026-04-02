# 🇳🇵 NEPSE Vision — AI-Powered Stock Analysis Platform

A full-stack Next.js 14 frontend for Nepal Stock Exchange analytics with AI predictions.

---

## ✅ Project Structure

```
nepse-vision/
├── src/
│   ├── app/
│   │   ├── api/auth/[...nextauth]/route.ts   ← NextAuth API
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── market/page.tsx
│   │   ├── prediction/page.tsx
│   │   ├── subscription/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── page.tsx                           ← Home/Landing
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── providers.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── StockTable.tsx
│   │   ├── StockChart.tsx
│   │   └── AuthForm.tsx
│   ├── services/
│   │   └── api.ts                             ← All API calls (Axios)
│   └── types/
│       └── stock.ts                           ← TypeScript types
├── .env.local                                 ← Environment variables
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started in VS Code

### Step 1 — Prerequisites

Make sure you have these installed:
- **Node.js** v18 or later → https://nodejs.org
- **VS Code** → https://code.visualstudio.com
- **Git** (optional but recommended)

Check your Node version:
```bash
node --version   # Should be v18+
npm --version    # Should be v9+
```

---

### Step 2 — Open Project in VS Code

1. Unzip / move the `nepse-vision` folder somewhere (e.g. `C:\Projects\nepse-vision`)
2. Open VS Code
3. Go to **File → Open Folder** → select `nepse-vision`

---

### Step 3 — Install Dependencies

Open the **integrated terminal** in VS Code:  
`View → Terminal` or press `` Ctrl + ` ``

Run:
```bash
npm install
```

This installs all packages (Next.js, Tailwind, Chart.js, NextAuth, Axios, etc.)

---

### Step 4 — Configure Environment Variables

The `.env.local` file is already created. Edit it:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=any-long-random-string-here-change-in-production

# Optional – only needed for Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Your backend API URL (if you have one)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**Generate a NEXTAUTH_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> ⚠️ The app works fully WITHOUT Google OAuth configured — email/password login works out of the box.

---

### Step 5 — Run the Development Server

```bash
npm run dev
```

Open your browser at: **http://localhost:3000**

---

## 🔐 Login Credentials (Demo)

Since this is a frontend with mock data, any email + password (6+ chars) works:

| Field    | Value              |
|----------|--------------------|
| Email    | test@example.com   |
| Password | password123        |

---

## 📱 Pages & Features

| Route           | Description                              |
|-----------------|------------------------------------------|
| `/`             | Landing page with hero & features        |
| `/login`        | Email + Google login                     |
| `/signup`       | Registration with validation             |
| `/dashboard`    | Market summary, gainers/losers, chart    |
| `/market`       | All NEPSE stocks with search & filter    |
| `/prediction`   | AI stock price prediction engine         |
| `/subscription` | Free vs Premium pricing plans            |
| `/profile`      | User profile & subscription status       |

---

## 🔧 Setting Up Google OAuth (Optional)

1. Go to https://console.cloud.google.com
2. Create a new project → **APIs & Services → Credentials**
3. Create an **OAuth 2.0 Client ID**
4. Set Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
5. Copy Client ID & Client Secret to `.env.local`

---

## 🔌 Connecting Your Backend

Edit `src/services/api.ts`. The `NEXT_PUBLIC_API_URL` in `.env.local` points to your backend.

Expected backend endpoints:
```
POST /api/login           → { token, user }
POST /api/signup          → { token, user }
GET  /api/stocks          → Stock[]
GET  /api/market/summary  → MarketSummary
GET  /api/prediction/:sym → PredictionResult
```

> The app falls back to **realistic mock data** if the backend is unavailable, so you can develop the UI without a backend.

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🎨 Tech Stack

| Technology     | Purpose                         |
|----------------|---------------------------------|
| Next.js 14     | App Router, SSR, API routes     |
| TypeScript     | Type safety                     |
| Tailwind CSS   | Styling                         |
| NextAuth.js    | Authentication (email + Google) |
| Axios          | HTTP requests                   |
| Chart.js       | Stock charts                    |
| Lucide React   | Icons                           |

---

## ❓ Troubleshooting

**"Module not found" error:**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Port 3000 already in use:**
```bash
npm run dev -- --port 3001
```

**Tailwind styles not applying:**
Make sure `globals.css` is imported in `layout.tsx` and `tailwind.config.js` content paths are correct.

**Google OAuth error:**
Check that the redirect URI in Google Console matches exactly: `http://localhost:3000/api/auth/callback/google`

---

## 🇳🇵 Built for Nepal's Investors

> ⚠️ NEPSE Vision provides AI-generated predictions for informational purposes only. Not financial advice.
