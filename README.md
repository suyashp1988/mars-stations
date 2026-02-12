# Mars Stations 🚀

A modern coworking space website built with Next.js and Tailwind CSS, ready for deployment on Cloudflare Pages.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Hosting:** Cloudflare Pages
- **Domain:** marsstations.com

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Git installed
- GitHub account
- Cloudflare account

### 1. Install Dependencies

```bash
cd C:\Projects\mars-stations
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 3. Build for Production

```bash
npm run build
```

This creates a static `out` folder ready for deployment.

---

## Deployment Guide

### Step 1: Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Mars Stations coworking site"

# Create a new repository on GitHub (via github.com), then:
git remote add origin https://github.com/YOUR_USERNAME/mars-stations.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
3. Select your GitHub account and the `mars-stations` repository
4. Configure build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
5. Click **Save and Deploy**

### Step 3: Connect Your Domain

1. In Cloudflare Pages, go to your project's **Custom domains** tab
2. Click **Set up a custom domain**
3. Enter `marsstations.com` (and optionally `www.marsstations.com`)
4. Cloudflare will automatically configure DNS since your domain is already on Cloudflare

---

## Project Structure

```
mars-stations/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main landing page
├── public/              # Static assets (add images here)
├── next.config.js       # Next.js config (static export)
├── tailwind.config.js   # Tailwind + custom Mars theme
├── package.json
└── README.md
```

---

## Customization

### Enable Contact Form

When you're ready to enable the contact section:

1. In `app/page.tsx`, find the contact section
2. Remove `section-disabled` class from the section
3. Remove `disabled` attribute from all inputs
4. Connect to your backend (Supabase, Formspree, etc.)

### Add Images

Place images in the `public/` folder:
- `public/logo.png` - Your logo
- `public/hero-bg.jpg` - Hero background
- `public/spaces/` - Photos of workspaces

Reference in code: `<img src="/logo.png" />`

### Update Colors

Edit `tailwind.config.js` to change the Mars color palette:

```js
mars: {
  500: '#f04d21',  // Primary Mars orange
  // ... other shades
}
```

---

## Next Steps

1. ✅ Deploy site
2. ⬜ Add real photos of the space
3. ⬜ Set up email service (e.g., Resend, SendGrid)
4. ⬜ Enable contact form
5. ⬜ Add pricing when ready
6. ⬜ Set up database for reservations (Supabase recommended)

---

## Support

Need help? Refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages)
