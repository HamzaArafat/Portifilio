# Leo Carter Portfolio — Next.js

A pixel-perfect recreation of the Dribbble design in Next.js 14 with TypeScript and Tailwind CSS.

## 🚀 Setup

```bash
# 1. Navigate to the project folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles, CSS variables, animations
│   ├── layout.tsx        # Root layout with fonts
│   └── page.tsx          # Main page
├── components/
│   ├── Navbar.tsx        # Fixed pill navbar
│   ├── Hero.tsx          # Hero section with stat cards
│   └── StatCard.tsx      # Floating stat card component
├── tailwind.config.ts    # Tailwind config with custom animations
└── package.json
```

## 🎨 Design Details

- **Dark theme** with deep navy/midnight blue background
- **Clash Display** font for headings (bold, geometric)
- **Satoshi** font for body text
- **Blue accent** (#3B7FF5) for CTAs and highlights
- **Frosted glass** stat cards with float animations
- **Dot grid** background texture
- **Radial glow** orbs for atmospheric depth
- **Staggered fade-up** animations on page load

## 🔧 Customization

### Replace the photo placeholder
In `components/Hero.tsx`, replace the placeholder div with:
```tsx
import Image from "next/image";
// ...
<Image src="/your-photo.jpg" alt="Leo Carter" fill style={{ objectFit: "cover" }} />
```

### Update stats
Edit the `StatCard` values in `components/Hero.tsx` to match your real numbers.

### Change color accent
Update `--accent-blue` in `app/globals.css`.
