# Dr. Maya Reynolds - Therapy Website

A modern, responsive therapy website built with Next.js and Tailwind CSS, designed for Dr. Maya Reynolds, a licensed therapist in San Francisco.

## Features

- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with a calming color palette
- **SEO Optimized**: Built with SEO best practices in mind
- **Accessible**: Follows accessibility guidelines
- **Fast Performance**: Optimized images and code splitting

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Next/Image**: Optimized image loading

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Homepage
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Hero section
│   ├── Services.tsx    # Services section
│   ├── About.tsx       # About section
│   ├── OurOffice.tsx   # Office section
│   ├── FAQ.tsx         # FAQ section
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer component
└── public/             # Static assets
```

## Color Palette

- **Primary**: Blue tones (#0ea5e9) - Trust, calm, professionalism
- **Secondary**: Purple tones (#a855f7) - Creativity, wisdom
- **Accent**: Orange tones (#f97316) - Warmth, energy

## Deployment

This project can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- Any platform supporting Next.js

## License

This project is created for the Grow My Therapy internship assignment.



