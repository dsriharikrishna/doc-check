# DocChoice SaaS Template

A premium, enterprise-level healthcare SaaS template built with Next.js 14, TypeScript, and high-quality animations.

## 🚀 Features
- **Next.js 14 App Router**: Modern and fast routing.
- **Tailwind CSS v4**: Cutting-edge styling with custom design tokens.
- **Framer Motion & GSAP**: Professional-grade micro-interactions and scroll animations.
- **Centralized Configuration**: All content, branding, and contact info are managed in a single file for instant re-branding.
- **Responsive Design**: Mobile-first, enterprise-grade UI.
- **Reusable UI Library**: Custom-built buttons, cards, and sections.

## 🛠 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Customization
To re-brand the entire template, simply edit:
`src/lib/constants.ts`

Here you can change:
- **Site Branding**: Name, Company Name, Tagline.
- **Navigation**: Link labels and targets.
- **Section Content**: Hero text, feature lists, counters, and benefits.
- **Contact Info**: Email, Phone, Address, Social Links.
- **Brands**: Partner logos and names.

### 3. Development
```bash
npm run dev
```

### 4. Production Build
```bash
npm run build
```

## 📂 Project Structure
- `src/app`: Root layout, global styles, and main page.
- `src/components`: UI library and page sections (Hero, About, Modules, etc.).
- `src/hooks`: Custom GSAP hooks for animations.
- `src/lib`: Constants, animation variants, and utilities.
- `src/types`: TypeScript interfaces for the entire project.

## 🎨 Design System
The template uses a sophisticated Blue to Teal gradient system. You can customize the color palette in `src/app/globals.css` using the defined CSS variables.

---
*Created for Moka Softwares Pvt Ltd.*
