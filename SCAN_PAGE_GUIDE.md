# 📄 How to Add the Scan Page to Your Project

## ✅ What's Been Added

1. **New Component**: `src/components/ScanPage.jsx` - The scan configuration page
2. **Updated**: `src/App.jsx` - Added routing support
3. **Updated**: `src/components/Header.jsx` - Added navigation links
4. **Updated**: `src/index.css` - Added glassmorphism card styles
5. **Updated**: `package.json` - Added react-router-dom dependency

---

## 🚀 Installation Steps

### Step 1: Update Dependencies

Since we added `react-router-dom`, you need to install it:

```bash
cd payload-factory
npm install
```

This will install the new dependency (react-router-dom@^6.26.0)

---

## 🎨 What the Scan Page Includes

### ✅ All Form Fields from Your Design:

1. **Repository Section**
   - Project Path (text input + Browse button)
   - Application Name (text input)

2. **Scan Configuration Section**
   - Max Token Length (dropdown: 128, 256, 512, 1024, 2048)
   - Batch Size (dropdown: 8, 16, 32, 64, 128)
   - Min Confidence (dropdown: 0.1 to 1.0)

3. **Export Settings Section**
   - Project Path (text input + Browse button)
   - Export Format (dropdown: Excel.xlsx, CSV.csv, JSON.json, PDF.pdf)

4. **Action Buttons**
   - Stop button (gray)
   - Scan button (red accent)

### ✅ Design Features:
- Glassmorphism cards with backdrop blur
- Dark theme matching your design
- Red accent borders
- Cyan-colored labels for specific fields
- Hover effects on buttons and inputs
- Icons for each section

---

## 📂 File Structure After Adding Scan Page

```
payload-factory/
├── src/
│   ├── components/
│   │   ├── Header.jsx        ← Updated with navigation
│   │   ├── Hero.jsx
│   │   ├── Radar.jsx
│   │   ├── Features.jsx
│   │   └── ScanPage.jsx      ← NEW SCAN PAGE
│   ├── App.jsx               ← Updated with routing
│   └── index.css             ← Updated with glassmorphism styles
└── package.json              ← Updated with react-router-dom
```

---

## 🔗 How Navigation Works

### Current Routes:

1. **Home/Landing Page**: `http://localhost:5173/`
   - Shows the radar animation and feature cards

2. **Scan Page**: `http://localhost:5173/scan`
   - Shows the scan configuration form

### Navigation:
- Click "Scan" in the header to go to the scan page
- Click "TURTLENECK" logo to return to home page
- The active page is highlighted in red

---

## 🎯 How to Test

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Visit the home page**:
   ```
   http://localhost:5173/
   ```

3. **Click "Scan" in the navigation** to see the new page

4. **Test the form**:
   - Type in the text fields
   - Select options from dropdowns
   - Click the buttons (they log to console for now)

---

## 🛠️ Customizing the Scan Page

### Change Form Default Values
**File**: `src/components/ScanPage.jsx` (Line 4-12)

```jsx
const [formData, setFormData] = useState({
  projectPath: '',
  applicationName: 'My App',  // ← Change default here
  maxTokenLength: '512',       // ← Change default here
  batchSize: '32',             // ← Change default here
  minConfidence: '0.3',        // ← Change default here
  exportProjectPath: '',
  exportFormat: 'Excel.xlsx'   // ← Change default here
});
```

### Add Dropdown Options
**File**: `src/components/ScanPage.jsx`

Find the select element and add more options:

```jsx
<select name="maxTokenLength" ...>
  <option value="128">128</option>
  <option value="256">256</option>
  <option value="512">512</option>
  <option value="4096">4096</option>  // ← Add new option
</select>
```

### Change Glassmorphism Effect
**File**: `src/index.css` (Line 17-23)

```css
.glassmorphism-card {
  background: rgba(20, 20, 20, 0.4);  /* ← Adjust transparency */
  backdrop-filter: blur(20px);         /* ← Adjust blur amount */
  box-shadow: 
    0 8px 32px 0 rgba(255, 0, 0, 0.1),  /* ← Adjust shadow color */
    inset 0 1px 1px 0 rgba(255, 255, 255, 0.05);
}
```

### Implement Browse Button Functionality

**File**: `src/components/ScanPage.jsx` (Line 17-20)

```jsx
const handleBrowse = (field) => {
  // Replace this with actual file browser logic
  // For web: use <input type="file" />
  // For Electron: use dialog.showOpenDialog()
  console.log(`Browse for ${field}`);
};
```

**Example for file input**:
```jsx
const handleBrowse = (field) => {
  const input = document.createElement('input');
  input.type = 'file';
  input.onchange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      [field]: file.path
    }));
  };
  input.click();
};
```

### Implement Scan Button Action

**File**: `src/components/ScanPage.jsx` (Line 22-26)

```jsx
const handleScan = () => {
  console.log('Scanning with data:', formData);
  
  // Add your scan logic here:
  // - Validate form data
  // - Make API call to backend
  // - Show loading state
  // - Navigate to results page
};
```

---

## 🎨 Styling Customization

### Change Input Background Color
Find inputs in `ScanPage.jsx` and modify:
```jsx
className="... bg-black/50 ..."
//              ↑ Change to bg-gray-900/50 or any color
```

### Change Border Colors
```jsx
className="... border-gray-700/50 ..."
//              ↑ Change to border-red-500/30 etc.
```

### Change Button Colors

**Stop Button**:
```jsx
className="... bg-gray-800/30 border-gray-600/30 text-gray-400 ..."
```

**Scan Button**:
```jsx
className="... bg-red-600/20 border-red-500/50 text-red-400 ..."
```

---

## 📱 Adding More Pages

To add another page (e.g., Command Center or Results):

### 1. Create the component:
```bash
# Create new file
touch src/components/CommandCenterPage.jsx
```

### 2. Add the route in App.jsx:
```jsx
import CommandCenterPage from './components/CommandCenterPage';

// Inside <Routes>:
<Route path="/command-center" element={<CommandCenterPage />} />
```

### 3. Update Header.jsx navigation:
```jsx
<Link to="/command-center" className="...">
  Command Center
</Link>
```

---

## 🐛 Troubleshooting

### Issue: "Module not found: react-router-dom"
**Solution**: 
```bash
npm install react-router-dom
```

### Issue: Glassmorphism not working
**Solution**: Make sure your browser supports backdrop-filter. Use Chrome/Edge/Safari.

### Issue: Page not found on refresh
**Solution**: This is normal in development. For production, configure your server for SPA routing.

### Issue: Form data not saving
**Solution**: Check the `handleInputChange` function and make sure `name` attributes match state keys.

---

## 🎯 Next Steps

1. ✅ Test the scan page
2. 🔧 Implement actual browse functionality
3. 🔧 Implement scan logic (API calls)
4. 📄 Create Command Center page
5. 📄 Create Results page
6. 🔗 Connect all pages with proper navigation

---

## 📝 Form Data Structure

The form stores data in this format:

```javascript
{
  projectPath: '',           // String
  applicationName: 'My App', // String
  maxTokenLength: '512',     // String
  batchSize: '32',           // String
  minConfidence: '0.3',      // String
  exportProjectPath: '',     // String
  exportFormat: 'Excel.xlsx' // String
}
```

You can access this data in `handleScan()` to send to your backend API.

---

## ✨ Summary

The Scan page is now fully integrated into your project with:
- ✅ Glassmorphism design matching your mockup
- ✅ All form fields and dropdowns
- ✅ Routing from home page to scan page
- ✅ Active navigation highlighting
- ✅ Hover effects and transitions
- ✅ Ready for backend integration

Just run `npm install` and `npm run dev` to see it in action! 🚀
