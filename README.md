# URBAN DHAAGAA — Premium Indian Fashion E-Commerce

A full-featured React + TypeScript + Vite + Tailwind CSS fashion e-commerce web application built for **Urban Dhaagaa**.

## Brand Logo Setup

Place your official `urban-dhaaga-logo.jpeg` file inside `public/urban-dhaaga-logo.jpeg` so it renders across the header, footer, auth pages, checkout, and favicon.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Optional Environment Variables (`.env`)

Copy `.env.example` to `.env` to enable Supabase Auth/Database, Razorpay payments, and role-based Admin access:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_RAZORPAY_KEY_ID`
- `VITE_ADMIN_EMAIL`

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab.
2. Import the project in Vercel (`npm run build`, output directory `dist`).
3. Add your environment variables in the Vercel dashboard and deploy.
