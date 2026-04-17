# Nitish Kopparaju - Portfolio Website

A modern, responsive personal portfolio website showcasing your experience as a Data Scientist.

## 🚀 Features

- **Fully Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean design with smooth animations and transitions
- **Interactive Photo Gallery** - Beautiful lightbox galleries for Dell experience and education
- **Interactive Elements** - Scroll animations, hover effects, and dynamic navigation
- **Fast Loading** - Optimized performance with minimal dependencies
- **SEO Friendly** - Proper HTML structure and meta tags
- **Keyboard & Touch Support** - Navigate galleries with arrow keys or swipe gestures

## 📁 Project Structure

```
Webpage/
├── index.html                      # Main HTML file
├── styles.css                      # All styling and responsive design
├── script.js                       # Interactive JavaScript features
├── README.md                       # This file
└── images/                         # Photo gallery images
    ├── HOW_TO_ADD_PHOTOS.md       # Detailed photo setup guide
    ├── dell/                      # Dell experience photos
    │   └── README.txt
    └── education/                 # Education photos (M.Tech, B.Tech)
        └── README.txt
```

## 🎨 Customization Guide

### Updating Content

1. **Personal Information** (in `index.html`):
   - Update name, title, bio in the hero section
   - Modify social media links
   - Change contact information

2. **Skills** (lines 120-180 in `index.html`):
   - Add or remove skill tags within each category
   - Create new categories if needed

3. **Experience** (lines 185-235 in `index.html`):
   - Update job details, dates, and descriptions
   - Add new positions by duplicating `.timeline-item`

4. **Projects** (lines 240-310 in `index.html`):
   - Edit project descriptions and technologies
   - Add more projects by duplicating `.project-card`

5. **Education** (lines 315-345 in `index.html`):
   - Update degree information
   - Add more entries by duplicating `.education-card`

### Adding Your Photos to the Gallery

**Supported Formats:** ✅ JPG, JPEG, PNG (all formats work - mix and match as needed!)

**Quick Start:**
1. Copy your photos to the appropriate folders:
   - Dell experience: `images/dell/` (e.g., photo1.jpg, photo2.png, photo3.jpeg)
   - M.Tech photos: `images/education/` (e.g., mtech1.jpg, mtech2.png, etc.)
   - B.Tech photos: `images/education/` (e.g., btech1.jpg, btech2.jpeg, etc.)

2. Edit `script.js` (around line 211) and **uncomment** the photo lines in the `galleries` object:
   ```javascript
   // Change from: // { src: 'images/dell/photo1.jpg', caption: 'Caption' },
   // Change to:   { src: 'images/dell/photo1.jpg', caption: 'My caption' },
   ```

3. See `images/HOW_TO_ADD_PHOTOS.md` for detailed instructions

**Gallery Features:**
- ✨ Full-screen lightbox modal
- ⌨️ Keyboard navigation (Arrow keys, ESC)
- 👆 Touch/swipe support on mobile
- 🖼️ Thumbnail preview
- 📱 Fully responsive
- 🎨 Supports JPG, JPEG, and PNG formats

### Changing Colors

Edit these CSS variables in `styles.css` (lines 8-18):

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Accent color */
    --accent-color: #10b981;       /* Highlight color */
    /* ... more colors ... */
}
```

### Adding Sections

1. Add new section in `index.html`
2. Add navigation link in the navbar
3. Style it in `styles.css`

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files (index.html, styles.css, script.js)
3. Go to Settings → Pages
4. Select main branch and save
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your Webpage folder
3. Site will be live instantly with a custom domain option

### Option 3: Vercel (Free)
1. Sign up at [vercel.com](https://vercel.com)
2. Import your project
3. Deploy with one click

### Option 4: Local Testing
- Simply open `index.html` in any web browser
- Or use Live Server extension in VS Code

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive features
- **Font Awesome** - Icons
- **Google Fonts** - Poppins font family

## 💡 Tips

1. **Images**: To add profile photo, create an `images` folder and reference it in HTML
2. **Resume Download**: Add a PDF resume and link it with a download button
3. **Analytics**: Add Google Analytics code before `</head>` tag
4. **SEO**: Update meta tags in `<head>` section for better search visibility
5. **Performance**: Images should be optimized (use WebP format for better compression)

## 🎯 Future Enhancements

Consider adding:
- [ ] Blog section
- [ ] Dark mode toggle
- [ ] Contact form with email integration
- [ ] Project filter by technology
- [ ] Testimonials section
- [ ] Downloadable resume
- [ ] Multilingual support

## 📝 License

This project is open source and available for personal use.

## 📞 Support

For questions or suggestions:
- Email: nitishkopparaju@gmail.com
- LinkedIn: [nitish-kopparaju](https://www.linkedin.com/in/nitish-kopparaju/)
- GitHub: [nit4921-AI](https://github.com/nit4921-AI)

---

**Made with ❤️ by Nitish Kopparaju**
