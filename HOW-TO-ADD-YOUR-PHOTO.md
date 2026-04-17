# 📸 How to Add Your Photo to the Profile Card

## Quick Steps

### Option 1: Add Your Photo (Recommended)

1. **Prepare your photo:**
   - Take or find a good quality photo of yourself
   - Best dimensions: Square format (e.g., 800x800px or 1000x1000px)
   - Acceptable formats: JPG, PNG, or WEBP
   - File size: Keep under 2MB for fast loading

2. **Save your photo:**
   - Place your photo in the `public` folder
   - Name it something simple like `my-photo.jpg` or `nitish.jpg`
   - Example path: `public/my-photo.jpg`

3. **Update the code:**
   - Open `src/components/About.jsx`
   - Find line with `avatarUrl="/avatar.svg"`
   - Change it to `avatarUrl="/my-photo.jpg"` (use your filename)
   - Also update `miniAvatarUrl="/my-photo.jpg"`

Example:
```jsx
<ProfileCard
  name="Nitish Kopparaju"
  title="Data Scientist"
  handle="nit4921-AI"
  status="Available for Hire"
  contactText="Contact Me"
  avatarUrl="/my-photo.jpg"          // ← Change this
  miniAvatarUrl="/my-photo.jpg"      // ← And this
  showUserInfo={true}
  ...
/>
```

4. **Save and refresh:**
   - Save the file (Ctrl+S)
   - The page will auto-reload
   - Your photo should now appear!

---

## Option 2: Use the Default Avatar (Current)

The default avatar is already set up with your initials "NK" and uses your brand colors (blue/purple). It looks professional and matches your theme!

**Current file:** `public/avatar.svg`

---

## Photo Tips for Best Results

### ✅ Good Photos:
- Professional headshot
- Good lighting (natural light is best)
- Clean background (solid color or blurred)
- Facing the camera
- Smiling or confident expression
- High resolution (at least 500x500px)

### ❌ Avoid:
- Blurry or pixelated photos
- Group photos (unless you crop yourself out)
- Photos with busy backgrounds
- Very dark or overexposed photos
- Photos with filters that distort colors

---

## Troubleshooting

### Photo not showing up?

1. **Check the file path:**
   - Make sure photo is in `public/` folder
   - Check filename matches exactly (case-sensitive!)
   - Example: If file is `My-Photo.jpg`, use `avatarUrl="/My-Photo.jpg"`

2. **Hard refresh the browser:**
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`

3. **Check file format:**
   - Must be `.jpg`, `.jpeg`, `.png`, or `.webp`
   - Not `.heic` or other formats

4. **Check browser console:**
   - Press F12 to open Developer Tools
   - Look for errors in Console tab
   - Check Network tab to see if image is loading

### Photo looks stretched or weird?

- Make sure your photo is square (same width and height)
- If rectangular, crop it to square before uploading
- Use free tools like:
  - Windows: Paint, Photos app
  - Online: photopea.com, canva.com
  - Mobile: Built-in photo editor

---

## File Structure

```
Webpage/
├── public/
│   ├── avatar.svg          ← Default avatar (your initials)
│   └── my-photo.jpg        ← Your photo goes here
├── src/
│   └── components/
│       └── About.jsx       ← Edit this file to change avatar path
```

---

## Advanced: Creating Custom Avatar

If you want to customize the default SVG avatar:

1. Open `public/avatar.svg` in a text editor
2. You can change:
   - Colors: Look for `#3b82f6` and `#8b5cf6` (gradients)
   - Initials: Change `NK` to anything you want
   - Size: Adjust `font-size="48"`

---

## Example Workflow

1. Take a professional photo with your phone
2. Transfer to computer
3. Rename to `nitish.jpg`
4. Copy to `Webpage/public/` folder
5. Open `src/components/About.jsx` in VS Code
6. Find line 13-14 (avatarUrl and miniAvatarUrl)
7. Change both to `/nitish.jpg`
8. Save (Ctrl+S)
9. Check your browser - photo appears!

---

## Need Help?

- **File is too large?** Use an online compressor:
  - tinypng.com
  - compressor.io
  - squoosh.app

- **Photo needs editing?** Free tools:
  - photopea.com (Photoshop alternative)
  - canva.com (easy cropping/filters)
  - remove.bg (remove background)

---

**That's it!** Your profile card will look even more professional with your actual photo. The 3D tilt effect makes any photo look amazing! ✨
