# Design Specifications - Payload Factory Landing Page

## 🎨 Design Language
**Ghostware Cybersecurity Aesthetics**

---

## 📐 Layout Structure (Top to Bottom)

### 1. Header/Navigation Bar
**Position**: Fixed at top
**Components**:
- Logo: "TURTLENECK" (left aligned, mono font)
- Navigation Items (right aligned):
  - 📄 Scan
  - 💻 Command Center
  - 📊 Results
- Red separator line below navigation

**Styling**:
- Dark background with slight transparency
- Red accents on hover
- Icon + text for each nav item

---

### 2. Background Layer
**Multiple Overlays (from back to front)**:

1. **Base**: Solid black (#000000)
2. **Code Screen**: Faded code snippets
   - Opacity: ~20%
   - Shows programming syntax
   - Distributed across background
3. **Gradient Overlays**:
   - Top to bottom fade
   - Left to right fade
   - Creates depth
4. **Grid Pattern**: Very subtle (3% opacity)
5. **Vignette**: Darkens edges

**Assets Used**:
- `background.png` - Code screen overlay

---

### 3. Radar Section (Center Hero)
**Design**: Concentric circles with animated sweep

**Elements**:
- **Circles**: 6 concentric rings
  - Sizes: 400px, 350px, 300px, 250px, 200px, 150px
  - Color: Red (#FF0000) with 20% opacity
  - Border: 1px solid

- **Center Logo**:
  - Image: `turtleneck-logo.png`
  - Size: 80px × 80px
  - Glow: Red pulsing effect (32px blur)
  - Drop shadow: Red tint

- **Radar Sweep**:
  - Animation: 360° rotation
  - Duration: 4 seconds
  - Timing: Linear, infinite loop
  - Effect: Gradient line from center
  - Color: Red gradient (transparent → bright → transparent)

- **Decorative Dots**:
  - Count: 3 random positions
  - Animation: Ping effect
  - Color: Red (#FF0000)
  - Delays: Staggered (0s, 1s, 2s)

**Dimensions**: 600px height

---

### 4. Hero Title Section
**Position**: Below radar, centered

**Main Headline**:
```
From Detection to
Exploitation — Instantly.
```
- Font Size: 7xl (very large)
- Font Weight: Bold
- Color: White
- Tracking: Tight
- Line Height: Comfortable spacing

**Supporting Line**:
```
Precision scanning with automated exploit modeling for red-team operations.
```
- Font Size: 2xl
- Font Weight: Light
- Color: Gray-400
- Position: Below title

---

### 5. Feature Cards Section
**Layout**: 3-column grid (responsive)

**Card Count**: 6 cards total
- Row 1: Cards 1, 2, 3
- Row 2: Cards 4, 5, 6

**Card Specifications**:
- **Aspect Ratio**: 4:3
- **Background**: Dark gradient (gray-900 to black)
- **Border**: Red (#FF0000) at 20% opacity
- **Corner Radius**: Large (rounded-lg)
- **Spacing**: Gap between cards: 24px

**Card Hover Effects**:
- Red overlay: 0% → 10% opacity
- Border glow: Transparent → Red 50% opacity
- Transition: 300ms smooth

**Current State**: Placeholders
- Each shows: "[ CARD PLACEHOLDER X ]"
- Note: "Replace with card image"
- Ready to accept images at: `/public/cards/card-X.png`

**Feature Cards (as shown in design)**:
1. ✅ Vulnerability Discovery
2. 🔄 Exploit Generation Engine
3. 🎯 Attack Path Mapping
4. 📊 Target Project Intelligence
5. 📈 Operational Exploit Index
6. 📋 Operational Backlog

---

## 🎨 Color Palette

### Primary Colors
- **Cyber Red**: `#FF0000`
- **Pure Black**: `#000000`
- **Deep Dark**: `#0A0A0A`
- **Dark Gray**: `#1A1A1A`

### Text Colors
- **Primary**: White (`#FFFFFF`)
- **Secondary**: Gray-400 (light gray)
- **Tertiary**: Gray-600 (medium gray)

### Accent & Effects
- **Red Glow**: Red-600 at 30% opacity
- **Border Glow**: Red-500 at 20-50% opacity
- **Hover Overlay**: Red-500 at 10% opacity

---

## 🔤 Typography

### Font Families
**Primary**: Inter (sans-serif)
- Weights: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

**Monospace**: Fira Code
- For code elements and logo
- Weights: 400, 500, 600

### Font Sizes
- **Hero Title**: 7xl (~4.5rem)
- **Supporting Text**: 2xl (~1.5rem)
- **Navigation**: Base (1rem)
- **Card Text**: sm (~0.875rem)

---

## ✨ Special Effects

### Glassmorphism
```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.1);
```

### Text Shadow
```css
text-shadow: 0 0 20px rgba(255, 0, 0, 0.5);
```

### Ambient Glow
- Position: Top-left and bottom-right
- Size: 384px (96 * 4)
- Color: Red-600 at 10% opacity
- Blur: 150px
- Effect: Creates atmospheric lighting

---

## 📏 Spacing & Layout

### Container
- Max Width: 7xl (1280px)
- Padding: Responsive
  - Mobile: 1rem
  - Desktop: 2rem

### Sections
- Hero Top Padding: 96px (pt-24)
- Hero Bottom Padding: 64px (pb-16)
- Feature Section Padding: 80px vertical (py-20)

### Grid
- Columns: 1 (mobile) → 2 (tablet) → 3 (desktop)
- Gap: 24px (gap-6)

---

## 🎬 Animations

### Radar Sweep
```css
@keyframes radarSweep {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
Duration: 4s
Timing: linear
Iteration: infinite
```

### Ping Effect (Dots)
- Built-in Tailwind animation
- Scale: 1 → 2 → 1
- Opacity: 1 → 0 → 1

### Pulse Effect (Logo Glow)
- Built-in Tailwind animation
- Opacity variation
- Smooth transitions

---

## 📱 Responsive Behavior

### Mobile (< 768px)
- Single column cards
- Smaller hero text
- Simplified radar (optional)
- Stacked navigation (if needed)

### Tablet (768px - 1024px)
- 2 column cards
- Medium hero text
- Full radar display

### Desktop (> 1024px)
- 3 column cards
- Full size hero text
- Full radar with all effects
- Maximum visual impact

---

## 🔧 Technical Implementation

### Framework
- **React 18** - Component-based UI
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling

### File Structure
```
src/
├── components/
│   ├── Header.jsx      (Navigation)
│   ├── Hero.jsx        (Title + Radar)
│   ├── Radar.jsx       (Animated radar)
│   └── Features.jsx    (6 cards)
├── assets/
│   ├── turtleneck-logo.png
│   └── background.png
└── App.jsx            (Main layout)
```

---

## 🎯 Design Principles Followed

1. **Dark First**: All elements designed for dark mode
2. **Red Accent**: Consistent use of red for highlights
3. **Depth**: Multiple layers create 3D effect
4. **Motion**: Subtle animations enhance experience
5. **Clarity**: Clear hierarchy and readable typography
6. **Cyber Aesthetic**: Technical, security-focused appearance
7. **Professional**: Clean, modern, enterprise-ready

---

## 📸 Visual References

**Reference Image**: PAYLOADFACTORY_landingpage.jpg
**Logo**: turtlenecklogo.png
**Background**: backgroundpayloadfactory.png

All design elements faithfully recreated from the provided mockup.

---

**Design Status**: ✅ Complete & Ready for Development
