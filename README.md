# Shirisha Portfolio

Production-ready personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion
- next-themes (dark/light mode)

## Project Structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    sections/
      about-section.tsx
      blog-section.tsx
      contact-section.tsx
      experience-section.tsx
      hero-section.tsx
      projects-section.tsx
      skills-section.tsx
    theme/
      theme-provider.tsx
      theme-toggle.tsx
    ui/
      section-heading.tsx
  data/
    portfolio.ts
  lib/
    utils.ts
  types/
    portfolio.ts
```

## Features

- Resume-driven content
- Responsive, mobile-first layout
- Reusable component architecture
- Dark/Light mode toggle
- Smooth scrolling + section animations
- SEO metadata + OpenGraph
- Accessible labels and keyboard-friendly controls
- Project filtering by tech stack
- Optional blog section

## Setup

1. Install dependencies:
   - `npm install`
2. Configure environment variables:
   - Copy `.env.example` to `.env.local`
   - Fill `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO`
   - For Gmail, use an App Password (not your normal login password)
3. Start dev server:
   - `npm run dev`
4. Build for production:
   - `npm run build`
5. Run production server:
   - `npm run start`

## Resume Download Link

The hero CTA points to `public/Siri_FE.pdf`. Place your resume file there for the download button to work in production.

## Contact Form Delivery

The contact form posts to `POST /api/contact` and sends an email with:
- Sender name
- Sender email
- Message body

If SMTP env variables are missing, the API returns a clear configuration error.
