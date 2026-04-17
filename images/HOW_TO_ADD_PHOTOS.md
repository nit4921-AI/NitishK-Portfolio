# 📸 Photo Gallery Setup Guide

Your portfolio now includes an interactive photo gallery system! Follow this guide to add your photos.

## 📁 Folder Structure

```
Webpage/
├── images/
│   ├── dell/          # Dell Technologies experience photos
│   │   ├── photo1.jpg
│   │   ├── photo2.jpg
│   │   ├── photo3.jpg
│   │   └── ...
│   └── education/     # Education-related photos
│       ├── mtech1.jpg # M.Tech photos
│       ├── mtech2.jpg
│       ├── btech1.jpg # B.Tech photos
│       ├── btech2.jpg
│       └── ...
```

## 🚀 How to Add Photos

### Step 1: Prepare Your Photos

1. **Collect your photos** from Dell experience, M.Tech, and B.Tech

2. **Choose your format** - All these work perfectly:
   - ✅ `.jpg` or `.JPG`
   - ✅ `.jpeg` or `.JPEG`
   - ✅ `.png` or `.PNG`
   - Mix and match formats as you like!

3. **Rename them** according to the pattern:
   - Dell photos: `photo1.jpg`, `photo2.png`, `photo3.jpeg`, etc.
   - M.Tech photos: `mtech1.jpg`, `mtech2.png`, `mtech3.jpeg`, etc.
   - B.Tech photos: `btech1.jpg`, `btech2.png`, `btech3.jpeg`, etc.

4. **Optimize for web** (recommended):
   - Resolution: 1920x1080 or smaller
   - Format: JPG, JPEG, or PNG (any format works!)
   - File size: Under 1MB each (use online compressors if needed)

### Step 2: Copy Photos to Folders

1. Copy your **Dell experience photos** to:
   ```
   images/dell/
   ```

2. Copy your **M.Tech photos** to:
   ```
   images/education/
   ```
   Name them: `mtech1.jpg`, `mtech2.jpg`, etc.

3. Copy your **B.Tech photos** to:
   ```
   images/education/
   ```
   Name them: `btech1.jpg`, `btech2.jpg`, etc.

### Step 3: Enable Photos in script.js (REQUIRED)

⚠️ **IMPORTANT**: The gallery will ONLY show photos you explicitly add to script.js

Open `script.js` and find the `galleries` object (around line 211).

**UNCOMMENT** the photo lines for each photo you uploaded:

**Before (photos hidden):**
```javascript
const galleries = {
    dell: {
        title: 'Dell Technologies - Data Science Internship',
        photos: [
            // { src: 'images/dell/photo1.jpg', caption: 'Your caption here' },
            // { src: 'images/dell/photo2.jpg', caption: 'Your caption here' },
        ]
    },
};
```

**After (photos visible - notice you can use .jpg, .jpeg, or .png!):**
```javascript
const galleries = {
    dell: {
        title: 'Dell Technologies - Data Science Internship',
        photos: [
            { src: 'images/dell/photo1.jpg', caption: 'First day at Dell' },
            { src: 'images/dell/photo2.png', caption: 'Team collaboration' },
            { src: 'images/dell/photo3.jpeg', caption: 'Office tour' },
        ]
    },
};
```

### Step 4: Add or Remove Photos

To **add more photos**:
1. Upload the photo to the appropriate folder
2. Add a new line in script.js:

```javascript
{ src: 'images/dell/photo6.jpg', caption: 'New photo caption' }
```

To **remove photos**: 
- Delete or comment out the photo line in script.js
- Optionally delete the image file from the folder

## ✨ Features

- **📱 Responsive**: Works on all devices
- **⌨️ Keyboard Navigation**: 
  - Arrow keys to navigate
  - ESC to close
- **👆 Touch Support**: Swipe left/right on mobile
- **🖼️ Thumbnails**: Quick navigation
- **🎨 Beautiful Modal**: Full-screen lightbox

## 🎯 Gallery Locations

The gallery buttons appear at:

1. **Dell Experience**: In the Experience section timeline
2. **M.Tech**: On the M.Tech education card
3. **B.Tech**: On the B.Tech education card

## 🔧 Troubleshooting

### "No photos available yet" notification appears?

1. **Did you uncomment the photo lines in script.js?** This is the most common issue!
   - Open script.js
   - Find the galleries object
   - Remove the `//` before each photo line
2. **Check file names** match exactly in script.js and your folders (case-sensitive)
3. **Verify file paths** are correct in `script.js`
4. **Ensure photos are in correct folders** (images/dell/ or images/education/)
5. **Check file formats** (JPG, JPEG, PNG supported)
6. **Refresh your browser** after making changes to script.js

### Photos showing but broken/not loading?

1. **Verify file names match** exactly between script.js and actual files
2. **Check file extensions match exactly**:
   - If file is `photo1.JPG`, use `'images/dell/photo1.JPG'` (capital letters)
   - If file is `photo2.jpeg`, use `'images/dell/photo2.jpeg'` (not .jpg)
   - File extensions are case-sensitive on some systems
3. **Supported formats**: .jpg, .jpeg, .png (and uppercase versions)
4. **Open browser console** (F12) to see specific error messages
5. **Ensure photo files aren't corrupted**

### Want different photo names?

Edit the `src` values in `script.js` to match your actual file names.

### Want to change the number of photos?

Simply add or remove photo objects from the arrays in `script.js`.

## 📝 Quick Examples

### Example 1: Using Different Formats
If you have these files in your folder:
```
images/dell/team.jpg      ← JPG format
images/dell/office.png    ← PNG format
images/dell/project.jpeg  ← JPEG format
```

Uncomment and update in `script.js`:
```javascript
dell: {
    title: 'Dell Technologies - Data Science Internship',
    photos: [
        { src: 'images/dell/team.jpg', caption: 'Amazing team at Dell' },
        { src: 'images/dell/office.png', caption: 'Modern office space' },
        { src: 'images/dell/project.jpeg', caption: 'Working on AI projects' }
    ]
}
```

### Example 2: All Same Format
You can also use all the same format if you prefer:
```javascript
mtech: {
    photos: [
        { src: 'images/education/mtech1.png', caption: 'Campus view' },
        { src: 'images/education/mtech2.png', caption: 'Lab session' },
    ]
}
            caption: 'Modern office space'
        },
        {
            src: 'images/dell/project.jpg',
            caption: 'Working on AI projects'
        }
    ]
}
```

## 🎨 Customization

### Change gallery button text:
In `index.html`, edit the button text:
```html
<button class="gallery-btn" data-gallery="dell">
    <i class="fas fa-images"></i> View Photos
</button>
```

### Change gallery title:
In `script.js`, edit the `title` property.

### Style the gallery:
Edit `styles.css` in the "Gallery Modal" section.

## 💡 Pro Tips

1. **Use consistent photo sizes** for better appearance
2. **Write descriptive captions** to tell your story
3. **Optimize images** before uploading (use TinyPNG or similar)
4. **Test on mobile** to ensure good mobile experience
5. **Add watermarks** if sharing publicly

## 🌐 Deployment

When deploying to GitHub Pages, Netlify, or Vercel:

1. **Ensure images folder is committed** to your repository
2. **Check .gitignore** doesn't exclude images
3. **Verify paths are relative** (not absolute)

## 📞 Need Help?

If you encounter issues:
1. Open browser console (F12) to check for errors
2. Verify all file paths
3. Check that photos are in correct formats
4. Ensure folders are in the right location

---

**Your gallery is ready! Just add your photos and refresh the page.** 🎉
