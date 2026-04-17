# Nitish Kopparaju - Portfolio Website

A modern, interactive portfolio website built with **React**, **Three.js**, and cutting-edge UI components.

## ✨ Features

### 🎨 Visual Components
- **ShapeBlur Background** - Animated Three.js shape blur effect that responds to mouse movement
- **Magnet Effect** - Interactive magnetic hover effects on all buttons and links
- **ProfileCard** - 3D tilting profile card with holographic effects
- **Dark Theme** - Professional dark theme with gradient backgrounds
- **Particle Effects** - Smooth, interactive particle animations

### 🔧 Technical Stack
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Three.js** - 3D graphics and WebGL effects
- **CSS3** - Advanced animations and gradients
- **Font Awesome** - Icon library

### 📱 Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized for all screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The site will open at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
Webpage/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with Indian flag
│   │   ├── Hero.jsx            # Hero section with ShapeBlur
│   │   ├── About.jsx           # About section with ProfileCard
│   │   ├── Skills.jsx          # Skills showcase
│   │   ├── Experience.jsx      # Work experience timeline
│   │   ├── Projects.jsx        # Featured projects
│   │   ├── Education.jsx       # Education history
│   │   ├── Contact.jsx         # Contact information
│   │   ├── Footer.jsx          # Footer component
│   │   ├── GalleryModal.jsx    # Photo gallery modal
│   │   ├── ShapeBlur.jsx       # Three.js shape blur effect
│   │   ├── ShapeBlur.css       # ShapeBlur styles
│   │   ├── Magnet.jsx          # Magnetic hover effect
│   │   ├── ProfileCard.jsx     # 3D profile card
│   │   └── ProfileCard.css     # ProfileCard styles
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global styles
│   └── main.jsx                # React entry point
├── public/                     # Static assets
├── images/                     # Photo gallery images
│   ├── dell/                   # Dell experience photos
│   └── education/              # Education photos
├── index.html                  # HTML entry point
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🎨 React Bits Components

This project integrates three premium components from **React Bits**:

### 1. ShapeBlur
- **Location**: Hero section background
- **Purpose**: Animated blurred shape that follows mouse cursor
- **Customization**: Edit props in `src/components/Hero.jsx`

### 2. Magnet
- **Location**: All buttons and interactive links
- **Purpose**: Creates magnetic pull effect on hover
- **Customization**: Adjust `padding` and `magnetStrength` props

### 3. ProfileCard
- **Location**: About section
- **Purpose**: 3D tilting card with holographic effects
- **Customization**: Edit props in `src/components/About.jsx`

## 📸 Adding Photos to Gallery

1. Create folders in `public/images/`:
   - `dell/` - For Dell Technologies photos
   - `education/` - For M.Tech and B.Tech photos

2. Add photos in supported formats (JPG, JPEG, PNG)

3. Update photo arrays in components:
   - Edit `Experience.jsx` for Dell photos
   - Edit `Education.jsx` for education photos

Example:
```javascript
const dellPhotos = [
  { url: '/images/dell/photo1.jpg', caption: 'Team collaboration' },
  { url: '/images/dell/photo2.jpg', caption: 'Project presentation' }
]
```

## 🎯 Customization

### Colors
Edit CSS variables in `src/App.css`:
```css
:root {
  --bg-primary: #0f172a;
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
  /* ... more variables */
}
```

### ShapeBlur Settings
In `src/components/Hero.jsx`:
```jsx
<ShapeBlur
  variation={0}          // 0-3 (different shapes)
  shapeSize={0.8}        // Size of shape
  roundness={0.5}        // Corner roundness
  borderSize={0.08}      // Border thickness
  circleSize={0.5}       // Hover circle size
  circleEdge={1}         // Circle edge softness
/>
```

### Profile Card
In `src/components/About.jsx`:
```jsx
<ProfileCard
  name="Your Name"
  title="Your Title"
  handle="your-github"
  status="Your Status"
  avatarUrl="/path/to/your/photo.jpg"
  enableTilt={true}
  behindGlowEnabled={true}
  innerGradient="linear-gradient(...)"
/>
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### GitHub Pages
1. Install `gh-pages`:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 📝 License

© 2026 Nitish Kopparaju. All rights reserved.

## 🤝 Credits

- **React Bits** - For ShapeBlur, Magnet, and ProfileCard components
- **Three.js** - For 3D graphics
- **Font Awesome** - For icons
- **Google Fonts** - For Poppins typography

---

**Built with ❤️ and React**
