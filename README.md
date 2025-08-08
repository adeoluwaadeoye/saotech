# 🏗️ SAOTECH Construction Website

Welcome to the codebase for **SAOTECH**, a high-performance, modern website built with **Next.js**. Designed for a leading construction firm, the website showcases projects, services, and career opportunities while offering a clean, user-focused experience on all devices.

> Built for credibility, designed for conversion.

---

## 🚀 Tech Stack

| Technology       | Purpose                                   |
|------------------|-------------------------------------------|
| [Next.js 14+](https://nextjs.org/) | React framework with App Router for routing and SSR |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling with responsive design |
| [Framer Motion](https://www.framer.com/motion/) | Animation library for smooth UI transitions |
| [Lucide React](https://lucide.dev/) | Lightweight SVG icon set |
| [Resend](https://resend.com/) | Email delivery for contact and job forms |
| [Vercel](https://vercel.com/) | Hosting, previews, and CI/CD |

---

## 🧱 Features Overview

- ⚡ **Performance-optimized**: Server-side rendering, code splitting, and lazy loading
- 📱 **Responsive Design**: Mobile-first layout with custom mobile/desktop nav logic
- 🎬 **Framer Motion Animations**: Smooth transitions, modals, hover effects, and counters
- 🏗️ **Project Gallery**: Interactive filterable grid with modal previews and skeleton loaders
- 📨 **Contact & Careers Forms**: Real-time email sending via Resend (CV upload supported)
- 🖼️ **CMS-Ready Architecture**: Mocked for easy swap-in of headless CMS (e.g., Sanity, Strapi)

---

## 📁 Project Structure

```bash
.
├── app/                      # App Router pages & layouts
│   ├── layout.tsx           # Global layout: fonts, header, footer
│   ├── page.tsx             # Homepage
│   ├── about/               # Company overview
│   ├── services/            # List of construction services
│   ├── projects/            # Interactive gallery with categories
│   ├── contact/             # Contact form and company info
│   ├── careers/             # Job application form with file upload
│   └── api/                 # Email and form handling (Resend)
├── components/              # Reusable React components
├── lib/                     # Helper utilities and API wrappers
├── public/                  # Static assets
├── styles/                  # Global stylesheets
├── .env.local               # Environment variables
├── tailwind.config.ts       # Tailwind configuration
└── README.md
