/* ========================================
   PHOTO GALLERY CONFIGURATION EXAMPLES
   ======================================== */

// This file shows you how to add photos to your portfolio gallery
// Open script.js and follow these examples

/* EXAMPLE 1: Adding Dell Experience Photos (Mixed Formats)
   --------------------------------------------------------- */

// If you have these files in images/dell/:
// - photo1.jpg   (JPG format)
// - photo2.png   (PNG format)
// - photo3.jpeg  (JPEG format)

// In script.js, update the dell section like this:

dell: {
    title: 'Dell Technologies - Data Science Internship',
    photos: [
        { src: 'images/dell/photo1.jpg', caption: 'First day at Dell Technologies' },
        { src: 'images/dell/photo2.png', caption: 'Team collaboration on ML projects' },
        { src: 'images/dell/photo3.jpeg', caption: 'Presenting the AI chatbot demo' }
    ]
}

/* EXAMPLE 2: Adding M.Tech Photos (PNG Format)
   -------------------------------------------- */

// If you have these files in images/education/:
// - mtech1.png
// - mtech2.png

// In script.js, update the mtech section like this:

mtech: {
    title: 'M.Tech - Manipal Institute of Technology',
    photos: [
        { src: 'images/education/mtech1.png', caption: 'Campus view at MIT' },
        { src: 'images/education/mtech2.png', caption: 'Data Science lab sessions' }
    ]
}

/* EXAMPLE 3: Adding B.Tech Photos (Mixed Formats)
   ----------------------------------------------- */

// If you have these files in images/education/:
// - btech1.jpeg
// - btech2.png
// - btech3.jpg

// In script.js, update the btech section like this:

btech: {
    title: 'B.Tech - Nalla Malla Reddy Engineering College',
    photos: [
        { src: 'images/education/btech1.jpeg', caption: 'College campus entrance' },
        { src: 'images/education/btech2.png', caption: 'Computer Science department' },
        { src: 'images/education/btech3.jpg', caption: 'Graduation day celebration' }
    ]
}

/* IMPORTANT NOTES:
   =============== */

// ✅ SUPPORTED FORMATS:
// - .jpg or .JPG
// - .jpeg or .JPEG  
// - .png or .PNG
// - You can mix and match formats in the same gallery!

// ✅ DO:
// - Only add photos that you've actually uploaded
// - Match file names exactly (case-sensitive on some systems)
// - Use forward slashes (/) in paths
// - Write meaningful captions
// - Mix different formats (.jpg, .png, .jpeg) as needed

// ❌ DON'T:
// - Leave example photos uncommented if files don't exist
// - Use backslashes (\) in paths
// - Forget to add commas between photo objects
// - Use spaces in file names (use underscores or hyphens instead)

/* TESTING:
   ======= */

// 1. Save your changes to script.js
// 2. Refresh your browser (F5)
// 3. Click "View Photos" button
// 4. If you see "No photos available" notification:
//    - Check that you uncommented the photo lines
//    - Verify file names match exactly
//    - Ensure photos are in the correct folder

/* WORKFLOW:
   ======== */

// Step 1: Copy your photos to appropriate folders (any format: .jpg, .jpeg, .png)
//         - Dell photos → images/dell/
//         - M.Tech photos → images/education/ (name them mtech1.jpg/.png/.jpeg, etc.)
//         - B.Tech photos → images/education/ (name them btech1.jpg/.png/.jpeg, etc.)

// Step 2: Open script.js

// Step 3: Find the galleries object (around line 211)

// Step 4: Uncomment the photo lines and update paths/captions:
//         Change FROM: // { src: 'images/dell/photo1.jpg', caption: 'Caption' },
//         Change TO:   { src: 'images/dell/photo1.jpg', caption: 'My actual caption' },
//         (Use .jpg, .jpeg, or .png - whatever format your file is!)

// Step 5: Save script.js

// Step 6: Refresh browser and test!

/* QUICK CHECKLIST:
   =============== */

// ☐ Photos uploaded to correct folder
// ☐ File names match exactly
// ☐ Photo lines uncommented in script.js
// ☐ Captions updated
// ☐ Commas added between objects
// ☐ script.js saved
// ☐ Browser refreshed
// ☐ Gallery tested

// That's it! Your gallery is ready to showcase your journey! 🎉
