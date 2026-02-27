# 🚗 Itzfizz Scroll-Driven Hero Animation

A scroll-interactive hero section built using **React, GSAP, and Tailwind CSS**, inspired by the reference car animation provided in the assignment.

This project demonstrates smooth scroll-based motion, performance-optimized animations, and premium UI interaction design.

---

## 🔗 Live Demo

👉 [https://shagunkimothi.github.io/itzfizz-scroll/]

---

## 📂 GitHub Repository

👉 [https://github.com/shagunkimothi/itzfizz-scroll]

---

## 🎯 Assignment Objective

To recreate a scroll-driven hero animation focusing on:

- Motion quality
- Scroll interaction logic
- Smooth UI transitions
- Performance optimization

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React (Vite) | Component-based UI framework |
| Tailwind CSS | Utility-first styling |
| GSAP | Animation engine |
| ScrollTrigger | Scroll-based interaction plugin |
| HTML / CSS / JS | Core web technologies |

---

## ✨ Features Implemented

### 🎬 Initial Load Animation
- Letter-by-letter headline animation with 3D stagger reveal
- Staggered statistics entry with smooth delay
- Car slide-in effect from the right
- Glow pulse animation on load

### 🖱️ Scroll-Based Animation (Core Feature)
- Hero section **pinned** during scroll progression
- Car **drives across screen** tied directly to scroll position
- Speed lines animate dynamically as scroll advances
- Headline **fades and scales out** on scroll
- Stats **fade out smoothly** as the user scrolls
- Glow effect **tracks the car** across the viewport

> All animations are tied to scroll position using `scrub` — not time-based autoplay.

---

## ⚡ Performance Optimizations

- Used `transform` properties exclusively (no layout reflow)
- Applied `will-change` for GPU-accelerated rendering
- Used GSAP `context()` for proper cleanup on unmount
- Easing applied selectively for natural, fluid motion
- Scroll triggers scoped to avoid unnecessary recalculations

---

## 📐 Folder Structure

```
itzfizz-scroll/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── HeroSection.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 How to Run Locally

**1. Clone the repository**
```bash
git clone <your-repo-link>
cd itzfizz-scroll
```

**2. Install dependencies**
```bash
npm install
```

**3. Start development server**
```bash
npm run dev
```

**4. Open in browser**
```
http://localhost:5173
```

---

## 🌍 Deployment

The project is deployed using **GitHub Pages**.

To deploy yourself:
```bash
npm run build
npx gh-pages -d dist
```

Live at: `https://<your-username>.github.io/itzfizz-scroll`

---

## 📌 Key Learnings

- Scroll-driven animation architecture using GSAP ScrollTrigger
- Pinning sections during scroll with `pin` and `scrub`
- Creating premium motion using `stagger` and interpolation
- Layered visual effects — glow, grid overlay, speed lines
- Performance-first animation design using only `transform` & `opacity`

---

## 👩‍💻 Developed By

**Shagun Kimothi**
Web Development Internship Assignment Submission
Itzfizz Digital