# Finora — Smart EMI Security Solution

Modern React + Vite + Tailwind CSS web platform for Finora's EMI lifecycle management, hardware-bound mobile security, and retail/distributor/NBFC financing infrastructure.

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Framer Motion** & **Lucide Icons**

## Project Structure
```text
├── package.json            # Root scripts forwarding to my-app
├── vercel.json             # Vercel build & SPA rewrite configuration
└── my-app/
    ├── public/
    │   ├── images/
    │   └── logo/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── data/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Local Development
```bash
npm install --prefix my-app
npm run dev
```

## Production Build
```bash
npm run build
```
