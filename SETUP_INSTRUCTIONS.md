# 🚀 Quick Setup Instructions

## Step 1: Install Dependencies

```bash
cd payload-factory
npm install
```

This will install all required packages including:
- React & React DOM
- Vite (build tool)
- Tailwind CSS
- PostCSS & Autoprefixer

## Step 2: Run Development Server

```bash
npm run dev
```

Your application will be available at: `http://localhost:5173`

## Step 3: Add Your Feature Card Images (Optional)

To replace the card placeholders with your actual feature cards:

1. Create a `cards` folder in the `public` directory:
   ```bash
   mkdir public/cards
   ```

2. Add your 6 card images with names:
   - `card-1.png`
   - `card-2.png`
   - `card-3.png`
   - `card-4.png`
   - `card-5.png`
   - `card-6.png`

3. Update `src/components/Features.jsx`:
   - Uncomment the `<img>` tag (around line 28)
   - Comment out or remove the placeholder `<div>` elements

## 🎨 Design Features Implemented

✅ Turtleneck logo with red glow effect
✅ Animated radar with sweeping animation
✅ Concentric radar circles
✅ Faded code background overlay
✅ Hero title: "From Detection to Exploitation — Instantly"
✅ Supporting tagline
✅ 6 card placeholders in 3-column grid
✅ Ghostware/cyber security dark theme
✅ Red accent colors (#FF0000)
✅ Navigation header with Scan, Command Center, Results

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js` to modify the color scheme.

### Adjust Radar Animation Speed
Edit `src/components/Radar.jsx` - find the `animation` property (line ~33):
```jsx
animation: 'radarSweep 4s linear infinite'
```
Change `4s` to your preferred duration.

### Modify Background Opacity
Edit `src/App.jsx` - find the background image div (around line 17):
```jsx
className="absolute inset-0 opacity-20"
```
Adjust `opacity-20` value.

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist` folder, ready to deploy!

## 🐛 Troubleshooting

**Port 5173 already in use?**
```bash
# Kill the process or use a different port
npm run dev -- --port 3000
```

**Module not found errors?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Tailwind styles not applying?**
- Make sure `index.css` is imported in `main.jsx`
- Check that Tailwind directives are at the top of `index.css`

---

Need help? Check the README.md for more details!
