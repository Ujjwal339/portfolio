# Portfolio — Ujjwal Kumar

Personal engineering portfolio showcasing VLSI/ASIC, RISC-V, Counter-UAS, Embedded Systems, and Edge ML projects.

**Live Site:** [https://portfolio-ujjwal339.vercel.app](https://portfolio-ujjwal339.vercel.app)

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion
- **Design:** Near-black canvas, Playfair Display + Inter typography, frosted-glass cards, copper accent (`#C98A54`), and an animated circuit-trace/signal SVG background.

## Run Locally

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — Type-check and build production bundle
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

## Structure

```text
src/
  components/
    Navbar.tsx        — chip-mark logo, section links, resume button
    Hero.tsx          — headline, badge, stats row, photo frame, circuit/signal SVG
    Projects.tsx      — project cards + "also built" list
    Skills.tsx        — skills across 6 domains
    Education.tsx     — degree, CGPA, coursework
    Achievements.tsx  — certifications + competition placements
    Contact.tsx       — email / GitHub / LinkedIn / more links, footer
```
