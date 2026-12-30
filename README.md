# Nabeel-ur-Rahman — Personal Portfolio

An editable, responsive personal portfolio built with React, Vite, TypeScript, and Tailwind CSS.

## Quick Start (Run on Your Computer)

1. Make sure you have **Node.js** (v18 or newer) installed: https://nodejs.org/
2. Extract this ZIP folder and open it in **VS Code** (or any terminal).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the link shown in your terminal (usually `http://localhost:3000`).

To build a production version for hosting (Netlify, Vercel, GitHub Pages, etc.):
```bash
npm run build
```

## Where to Edit Your Content

- **Visual Editor (no coding needed):** Click **Edit Portfolio** in the top navigation bar to edit text, upload logos/photos, add education or milestone entries, change colors, export/import JSON backups, and print to PDF.
- **Default Portfolio Content:** Edit `src/data/defaultPortfolio.ts` to change the built-in text, links, student ID, education entries, milestones, and skills.
- **Color Themes & Shadows:** Edit `src/index.css` to customize the four themes (`emerald`, `sapphire`, `teal`, `slate`), gradients, shadows, and transition timings.
- **Institution Logos:** Located in `public/assets/images/`:
  - `kiet-university.png`
  - `hikmah-institute.png`
  - `fazaia-college.png`
- **Page Structure & Sections:**
  - `src/App.tsx` — Main layout and sections
  - `src/components/Header.tsx` — Navigation bar and scroll progress bar
  - `src/components/HeroMonogram.tsx` — Hero visual panel / optional portrait
  - `src/components/DetailModal.tsx` — Lightbox details for education & milestones
  - `src/components/EditorDrawer.tsx` — Slide-over portfolio editor
  - `src/components/Reveal.tsx` — Scroll-reveal animations
