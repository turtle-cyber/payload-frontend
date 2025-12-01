# Payload Factory - Quick Reference Guide

## 🎯 Project Overview

This is a React-based landing page for Turtleneck's Payload Factory, featuring:
- Animated radar interface with your Turtleneck logo
- Ghostware/cybersecurity themed design
- Dark background with faded code overlay
- 6 feature card placeholders
- Responsive layout with Tailwind CSS

## 📂 Key Files & Their Purpose

### Configuration Files
- `package.json` - Project dependencies and scripts
- `vite.config.js` - Vite build tool configuration
- `tailwind.config.js` - Tailwind CSS customization (colors, fonts)
- `postcss.config.js` - PostCSS plugins configuration
- `.eslintrc.cjs` - Code linting rules

### Source Files
- `src/main.jsx` - Application entry point
- `src/App.jsx` - Main app component with background and layout
- `src/index.css` - Global styles and Tailwind directives

### Components
- `src/components/Header.jsx` - Top navigation (Scan, Command Center, Results)
- `src/components/Hero.jsx` - Main hero section with title
- `src/components/Radar.jsx` - Animated radar with logo
- `src/components/Features.jsx` - 6 card placeholders

### Assets
- `src/assets/turtleneck-logo.png` - Your logo
- `src/assets/background.png` - Code background image

## 🎨 Key Design Elements

### Colors (defined in tailwind.config.js)
```js
cyber: {
  red: '#FF0000',      // Primary accent
  dark: '#0A0A0A',     // Deep black
  gray: '#1A1A1A',     // Dark gray
}
```

### Radar Animation
- Location: `src/components/Radar.jsx`
- Speed: 4 seconds per rotation (adjustable)
- Circles: 6 concentric circles
- Glow: Red pulsing effect on logo

### Background Layers (in App.jsx)
1. Solid black base
2. Code image overlay (20% opacity)
3. Gradient fades (top, bottom, sides)
4. Grid pattern (very subtle)
5. Vignette effect

## 🔧 Common Customizations

### 1. Change Radar Speed
File: `src/components/Radar.jsx`
```jsx
animation: 'radarSweep 4s linear infinite'
//                     ↑ Change this value
```

### 2. Modify Background Code Opacity
File: `src/App.jsx`
```jsx
className="absolute inset-0 opacity-20"
//                            ↑ Adjust 0-100
```

### 3. Update Hero Title
File: `src/components/Hero.jsx`
```jsx
<h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
  <span className="text-white">Your New Title</span>
</h1>
```

### 4. Add Feature Card Images
File: `src/components/Features.jsx`

Uncomment this section (around line 26):
```jsx
<img 
  src={`/cards/card-${card.id}.png`} 
  alt={`Feature ${card.id}`}
  className="w-full h-full object-cover"
/>
```

Then add your images to `public/cards/` folder.

### 5. Change Red Accent Color
File: `tailwind.config.js`
```js
colors: {
  cyber: {
    red: '#YOUR_COLOR_HERE',
  }
}
```

## 📝 npm Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🌐 Navigation Links

Current navigation items in Header.jsx:
- **Scan** → `#scan`
- **Command Center** → `#command-center`
- **Results** → `#results`

To make these functional, add corresponding sections with matching IDs in App.jsx.

## 🎭 Animation Details

### Radar Sweep
- **Type**: CSS keyframe animation
- **Duration**: 4 seconds
- **Timing**: Linear (constant speed)
- **Loop**: Infinite
- **Effect**: 360° rotation from center

### Ping Dots
- **Count**: 3 decorative dots
- **Animation**: Tailwind's built-in `animate-ping`
- **Delays**: Staggered (0s, 1s, 2s)

### Logo Glow
- **Effect**: Pulsing red backdrop
- **Animation**: Tailwind's `animate-pulse`
- **Color**: Red 600 at 30% opacity

## 🚀 Deployment Ready

The project is configured for deployment to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

Just run `npm run build` and deploy the `dist` folder!

## 📱 Responsive Breakpoints

Tailwind's default breakpoints:
- `sm`: 640px
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px
- `2xl`: 1536px

## 🔒 Security Note

This is a client-side only application. No backend required for the landing page.

---

**Questions?** Check README.md or SETUP_INSTRUCTIONS.md for more details!
