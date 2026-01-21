# 🚀 Complete Setup Guide - Smart and Sustainable Farming

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Weather API Setup](#weather-api-setup)
4. [Running the Application](#running-the-application)
5. [Project Structure](#project-structure)
6. [Available Pages](#available-pages)
7. [Customization Guide](#customization-guide)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Check Your Installation
```bash
node --version    # Should show v14.x.x or higher
npm --version     # Should show 6.x.x or higher
```

---

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd "e:/DT project/smart-and-sustainable-farming"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React 19.2.0
- React DOM 19.2.0
- React Router DOM 6.22.0
- Tailwind CSS 3.4.1
- PostCSS and Autoprefixer
- All other required packages

**Installation time**: ~2-3 minutes (depending on internet speed)

### Step 3: Verify Installation
Check that `node_modules` folder was created and contains packages.

---

## Weather API Setup (Optional but Recommended)

The Weather Information page uses OpenWeatherMap API for real-time weather data.

### Get Your Free API Key

1. **Visit OpenWeatherMap**
   - Go to: https://openweathermap.org/api
   - Click "Sign Up" (top right)

2. **Create Account**
   - Enter your details
   - Verify your email
   - Log in to your account

3. **Get API Key**
   - Go to "API keys" tab in your account
   - Copy your default API key
   - Or create a new one

4. **Add API Key to Project**
   - Open: `src/pages/WeatherInfo.jsx`
   - Find line: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace with: `const API_KEY = 'your-actual-api-key';`

### Example:
```javascript
// Before
const API_KEY = 'YOUR_API_KEY_HERE';

// After
const API_KEY = 'abc123def456ghi789jkl012mno345pq';
```

**Note**: API key activation may take 10-15 minutes after creation.

---

## Running the Application

### Development Mode

```bash
npm start
```

This will:
- Start the development server
- Open http://localhost:3000 in your browser
- Enable hot reloading (changes appear automatically)
- Show compilation errors in the console

**Server startup time**: ~10-20 seconds

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Test the Build Locally

```bash
# Install serve globally (one time only)
npm install -g serve

# Serve the build folder
serve -s build
```

---

## Project Structure

```
smart-and-sustainable-farming/
│
├── public/                      # Static files
│   ├── index.html              # HTML template
│   ├── favicon.ico             # Site icon
│   └── manifest.json           # PWA manifest
│
├── src/                        # Source code
│   ├── components/             # Reusable components
│   │   ├── Navbar.jsx         # Navigation (8 links)
│   │   ├── Footer.jsx         # Footer (4 columns)
│   │   ├── HeroSection.jsx    # Hero banner
│   │   ├── CropCard.jsx       # Crop display card
│   │   ├── TechCard.jsx       # Technology card
│   │   └── NewsCard.jsx       # Blog article card
│   │
│   ├── pages/                  # Page components
│   │   ├── Home.jsx           # Landing page
│   │   ├── CropLearning.jsx   # 12 crop guides
│   │   ├── TechnologyHub.jsx  # 12 technologies
│   │   ├── Sustainability.jsx # 6 practices
│   │   ├── WeatherInfo.jsx    # Weather + API
│   │   ├── GovernmentSchemes.jsx # 10 schemes
│   │   ├── MarketPrices.jsx   # 20+ prices
│   │   ├── Community.jsx      # Forum
│   │   ├── Blog.jsx           # 12 articles
│   │   ├── AboutUs.jsx        # About page
│   │   ├── FAQ.jsx            # 15 FAQs
│   │   ├── Feedback.jsx       # Feedback form
│   │   └── Contact.jsx        # Contact form
│   │
│   ├── App.js                  # Main app + routing
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
│
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies
├── README.md                   # Documentation
├── PROJECT_SUMMARY.md          # Complete feature list
└── SETUP_GUIDE.md             # This file
```

---

## Available Pages

### Navigation Structure

**Main Navigation (Navbar):**
1. Home - `/`
2. Learn Crops - `/crops`
3. Technologies - `/technology`
4. Weather - `/weather`
5. Market Prices - `/market`
6. Schemes - `/schemes`
7. Blog - `/blog`
8. Community - `/community`

**Additional Pages (Footer):**
9. Sustainability - `/sustainability`
10. About Us - `/about`
11. FAQ - `/faq`
12. Feedback - `/feedback`
13. Contact - `/contact`

### Page Access

Simply click navigation links or type URLs:
- http://localhost:3000/
- http://localhost:3000/crops
- http://localhost:3000/weather
- etc.

---

## Customization Guide

### 1. Change Color Theme

**File**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0fdf4',   // Lightest green
        100: '#dcfce7',
        200: '#bbf7d0',
        300: '#86efac',
        400: '#4ade80',
        500: '#22c55e',  // Main green
        600: '#16a34a',
        700: '#15803d',
        800: '#166534',
        900: '#14532d',  // Darkest green
      },
    },
  },
}
```

**Change to Blue Theme Example:**
```javascript
primary: {
  500: '#3b82f6',  // Blue
  600: '#2563eb',
  700: '#1d4ed8',
  // ... etc
}
```

### 2. Add More Crops

**File**: `src/pages/CropLearning.jsx`

Find the `crops` array and add:

```javascript
{
  id: 13,
  name: 'Carrot',
  icon: '🥕',
  category: 'Vegetables',
  details: {
    soil: 'Sandy loam, well-drained',
    water: 'Regular watering, avoid waterlogging',
    fertilizer: 'Balanced NPK, organic compost',
    climate: 'Cool season crop, 15-20°C',
    pestControl: 'Crop rotation, neem spray',
    harvesting: '70-80 days, when roots are mature',
    tips: 'Thin seedlings early, keep soil loose'
  }
}
```

### 3. Update Market Prices

**File**: `src/pages/MarketPrices.jsx`

Find the `marketData` array and modify prices:

```javascript
{ 
  id: 1, 
  crop: 'Rice', 
  icon: '🌾', 
  price: 2850,  // Update this
  unit: 'quintal', 
  market: 'Delhi', 
  region: 'North', 
  date: '2025-10-14',  // Update date
  change: '+5%',  // Update change
  trend: 'up' 
}
```

### 4. Add Blog Articles

**File**: `src/pages/Blog.jsx`

Add to the `articles` array:

```javascript
{
  id: 13,
  title: 'Your Article Title',
  description: 'Article description...',
  image: 'https://images.unsplash.com/photo-xxxxx',
  date: 'October 14, 2025',
  category: 'Technology',
  author: 'Your Name'
}
```

### 5. Modify Navigation Links

**File**: `src/components/Navbar.jsx`

Update the `navLinks` array:

```javascript
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Your New Page', path: '/newpage' },
  // ... add or remove links
];
```

### 6. Change Site Name/Logo

**File**: `src/components/Navbar.jsx`

```javascript
<Link to="/" className="flex items-center space-x-2">
  <span className="text-2xl">🌱</span>  {/* Change emoji */}
  <span className="text-xl font-bold text-primary-700">
    Your Site Name  {/* Change text */}
  </span>
</Link>
```

---

## Troubleshooting

### Issue: Port 3000 Already in Use

**Solution 1**: Kill the process using port 3000
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

**Solution 2**: Use a different port
```bash
# Windows
set PORT=3001 && npm start

# Mac/Linux
PORT=3001 npm start
```

### Issue: Tailwind Styles Not Working

**Check**:
1. `tailwind.config.js` exists
2. `postcss.config.js` exists
3. `index.css` has Tailwind directives:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
4. Restart dev server: `npm start`

### Issue: Module Not Found

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: Weather API Not Working

**Check**:
1. API key is correct (no extra spaces)
2. API key is activated (wait 10-15 minutes)
3. Internet connection is active
4. City name is spelled correctly
5. Check browser console for error messages

### Issue: Build Fails

**Solution**:
```bash
# Clear cache and rebuild
npm run build -- --clean
```

### Issue: Blank Page After Build

**Check**:
1. Browser console for errors
2. All imports are correct
3. No syntax errors in code
4. Run `npm start` to see detailed errors

---

## Performance Tips

### 1. Optimize Images
- Use compressed images
- Consider lazy loading for blog images
- Use appropriate image sizes

### 2. Code Splitting
Already implemented via React Router

### 3. Production Build
Always use `npm run build` for deployment

---

## Deployment Options

### 1. Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### 2. Netlify
- Connect GitHub repository
- Build command: `npm run build`
- Publish directory: `build`

### 3. GitHub Pages
```bash
# Add to package.json
"homepage": "https://yourusername.github.io/repo-name"

# Install gh-pages
npm install --save-dev gh-pages

# Add scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

---

## Development Workflow

### 1. Make Changes
- Edit files in `src/` folder
- Save changes
- Browser auto-refreshes

### 2. Test Changes
- Check all pages
- Test on mobile view (DevTools)
- Verify forms work
- Check console for errors

### 3. Commit Changes
```bash
git add .
git commit -m "Description of changes"
git push
```

---

## Useful Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check for package updates
npm outdated

# Update packages
npm update

# Clear npm cache
npm cache clean --force
```

---

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## Additional Resources

### Documentation
- [React Docs](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenWeatherMap API](https://openweathermap.org/api)

### Learning
- [React Tutorial](https://react.dev/learn)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## Support

### Need Help?

1. **Check Documentation**
   - README.md
   - PROJECT_SUMMARY.md
   - This SETUP_GUIDE.md

2. **Common Issues**
   - See Troubleshooting section above

3. **Contact**
   - Email: support@smartfarming.com
   - Community: Visit /community page

---

## Quick Reference

### File Locations
- **Add Crops**: `src/pages/CropLearning.jsx`
- **Add Technologies**: `src/pages/TechnologyHub.jsx`
- **Update Prices**: `src/pages/MarketPrices.jsx`
- **Add Articles**: `src/pages/Blog.jsx`
- **Change Colors**: `tailwind.config.js`
- **Update Navigation**: `src/components/Navbar.jsx`
- **Weather API Key**: `src/pages/WeatherInfo.jsx`

### Important URLs
- **Development**: http://localhost:3000
- **OpenWeatherMap**: https://openweathermap.org/api
- **Tailwind Docs**: https://tailwindcss.com/docs

---

## ✅ Setup Checklist

- [ ] Node.js installed
- [ ] Project dependencies installed (`npm install`)
- [ ] Weather API key configured (optional)
- [ ] Development server running (`npm start`)
- [ ] All pages accessible
- [ ] Mobile view tested
- [ ] Forms working
- [ ] No console errors

---

**🎉 You're all set! Happy farming! 🌱**
