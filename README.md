# Payload Factory - Turtleneck

A modern cybersecurity landing page with ghostware aesthetics, featuring an animated radar interface and glassmorphism design elements.

## 🚀 Features

- **Animated Radar Interface**: Real-time radar sweep animation with concentric circles
- **Ghostware Aesthetics**: Dark theme with red accents and code overlays
- **Glassmorphism Effects**: Modern translucent UI elements
- **Responsive Design**: Fully responsive layout built with Tailwind CSS
- **React + Vite**: Fast development with modern tooling

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd payload-factory
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
payload-factory/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and static files
│   │   ├── turtleneck-logo.png
│   │   └── background.png
│   ├── components/     # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Radar.jsx
│   │   └── Features.jsx
│   ├── App.jsx        # Main application component
│   ├── main.jsx       # Application entry point
│   └── index.css      # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Customization

### Adding Feature Card Images

Replace the placeholder cards in the Features section:

1. Add your card images to `public/cards/` directory
2. Update the `Features.jsx` component to reference your images:

```jsx
<img 
  src={`/cards/card-${card.id}.png`} 
  alt={`Feature ${card.id}`}
  className="w-full h-full object-cover"
/>
```

### Modifying Colors

Edit the color scheme in `tailwind.config.js`:

```js
colors: {
  cyber: {
    red: '#FF0000',
    dark: '#0A0A0A',
    gray: '#1A1A1A',
  }
}
```

## 🎯 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformations

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For any questions or contributions, please contact the project maintainer.

---

**Made with ❤️ for Turtleneck**
