# Katung.dev - Stardew Valley Inspired Portfolio

A personal portfolio built with modern web technologies, inspired by the cozy, handcrafted pixel-art aesthetic of Stardew Valley. It acts as a single-page scrolling experience for the main content, with a dedicated `/resume` page, animated using Framer Motion.

## Features
- **Stardew Valley Aesthetic**: Custom pure Tailwind CSS setup mirroring the colors and vibes of Stardew Valley.
- **Dark/Light Mode**: Full theme switching using `next-themes`.
- **Single Page Scroll**: Smooth navigation between Home, About, Projects, and Contact sections.
- **Framer Motion Animations**: Fade-ins, slide-ups, and hover effects.
- **Lazy Loaded Assets**: Next.js optimized `<Image>` components for fast load times.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Package Manager**: Bun

## Local Development Setup

1. **Install Dependencies**
   ```bash
   bun install
   ```
2. **Run the Development Server**
   ```bash
   bun dev
   ```
3. **Open the browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure
- `app/layout.tsx`: Root layout including global fonts (`Inter`, `Press Start 2P`), `ThemeProvider`, and `<Navbar>`.
- `app/page.tsx`: The main landing page containing the Hero, About, Projects, and Contact sections all rendered in a continuous scroll layout with Framer Motion reveals.
- `app/resume/page.tsx`: Dedicated resume view parsing structured skills, education, and contact data.
- `app/globals.css`: Tailwind configuration defining the light and dark CSS variables for the Stardew Valley theme.
- `app/components/`: Reusable pure Tailwind UI components (`Button`, `Card`, `Badge`, `Navbar`, `ThemeToggle`).
- `public/`: Static assets, images, fonts.
