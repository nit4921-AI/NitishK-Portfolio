// Initialize Antigravity Background
window.addEventListener('DOMContentLoaded', () => {
    const antigravityContainer = document.getElementById('antigravity-bg');
    if (antigravityContainer && window.AntigravityBackground) {
        new AntigravityBackground(antigravityContainer, {
            count: 250,
            magnetRadius: 150,
            ringRadius: 100,
            waveSpeed: 0.02,
            waveAmplitude: 15,
            particleSize: 2,
            lerpSpeed: 0.08,
            color: '#3b82f6',
            glowColor: 'rgba(59, 130, 246, 0.6)',
            autoAnimate: true
        });
    }
});

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
const animatedElements = document.querySelectorAll('.skill-category, .project-card, .education-card, .timeline-item, .contact-card');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Typing effect for hero subtitle (optional enhancement)
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Scroll reveal animation
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.about-text, .section-title');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize reveal elements
document.querySelectorAll('.about-text, .section-title').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease';
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Console message for developers
console.log('%c👋 Hello, Developer!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cInterested in how this was built? Let\'s connect!', 'font-size: 14px; color: #8b5cf6;');
console.log('%c📧 nitishkopparaju@gmail.com', 'font-size: 12px; color: #10b981;');

// ==================== Photo Gallery System ====================

// Gallery data structure - Add your photos here
// SUPPORTED FORMATS: .jpg, .jpeg, .png, .JPG, .JPEG, .PNG
// INSTRUCTIONS: Add photos to images/dell/ or images/education/ folders
// Then uncomment and fill in the photo entries below
const galleries = {
    dell: {
        title: 'Dell Technologies - Data Science Internship',
        photos: [
            // Uncomment and edit as you add photos (any format: .jpg, .jpeg, .png):
            { src: 'images/dell/photo2.jpg', caption: 'First Day at Dell Technologies' },
            { src: 'images/dell/photo1.jpeg', caption: 'Dell Technologies Team' },
            { src: 'images/dell/photo3.jpg', caption: 'Our Coffee Cup 😜' },
        ]
    },
    mtech: {
        title: 'M.Tech - Manipal Institute of Technology',
        photos: [
            // Uncomment and edit as you add photos (any format: .jpg, .jpeg, .png):
            { src: 'images/education/mtech7.jpg', caption: 'Convocation Ceremony' },
            {src: 'images/education/mtech6.jpg', caption: 'Convocation Ceremony' },
            {src: 'images/education/mtech8.jpg', caption: 'Convocation Ceremony' },
            {src: 'images/education/mtech9.jpg', caption: 'Convocation Ceremony' },
            { src: 'images/education/mtech2.jpg', caption: 'Data Science 2023 - 2025' },
            { src: 'images/education/mtech1.jpg', caption: 'Data Science 2023 - 2025' },
            { src: 'images/education/mtech3.jpg', caption: 'Trip to Kings' },
            { src: 'images/education/mtech4.jpg', caption: 'Trip to Kings' },
            { src: 'images/education/mtech5.jpg', caption: 'Trip to Kings' },

        ]
    },
    btech: {
        title: 'B.Tech - Nalla Malla Reddy Engineering College',
        photos: [
            // Uncomment and edit as you add photos (any format: .jpg, .jpeg, .png):
            { src: 'images/education/btech1.jpg', caption: 'Our Campus' },
            {src: 'images/education/btech3.jpg', caption: 'Trip to Wonderla' },
            { src: 'images/education/btech2.jpg', caption: 'The 5 musketeers' },
            
            // { src: 'images/education/btech3.png', caption: 'Your caption here' },
        ]
    }
};

// Gallery state
let currentGallery = null;
let currentIndex = 0;

// Modal elements
const modal = document.getElementById('galleryModal');
const modalClose = document.querySelector('.modal-close');
const galleryTitle = document.getElementById('galleryTitle');
const galleryImage = document.getElementById('galleryImage');
const galleryCaption = document.getElementById('galleryCaption');
const thumbnailsContainer = document.getElementById('galleryThumbnails');
const prevBtn = document.querySelector('.gallery-nav.prev');
const nextBtn = document.querySelector('.gallery-nav.next');
const currentImageSpan = document.getElementById('currentImage');
const totalImagesSpan = document.getElementById('totalImages');

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `gallery-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3500);
}

// Open gallery
function openGallery(galleryName) {
    currentGallery = galleries[galleryName];
    
    if (!currentGallery || currentGallery.photos.length === 0) {
        showNotification('📸 No photos available yet. Add your photos to the images folder and update script.js to see them here!', 'info');
        return;
    }
    
    currentIndex = 0;
    galleryTitle.textContent = currentGallery.title;
    totalImagesSpan.textContent = currentGallery.photos.length;
    
    renderGallery();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close gallery
function closeGallery() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentGallery = null;
}

// Render gallery
function renderGallery() {
    if (!currentGallery) return;
    
    const photo = currentGallery.photos[currentIndex];
    
    // Update main image
    galleryImage.src = photo.src;
    galleryImage.alt = photo.caption;
    galleryCaption.textContent = photo.caption;
    
    // Update counter
    currentImageSpan.textContent = currentIndex + 1;
    
    // Update navigation buttons
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === currentGallery.photos.length - 1;
    
    // Render thumbnails
    renderThumbnails();
}

// Render thumbnails
function renderThumbnails() {
    thumbnailsContainer.innerHTML = '';
    
    currentGallery.photos.forEach((photo, index) => {
        const thumb = document.createElement('img');
        thumb.src = photo.src;
        thumb.alt = photo.caption;
        thumb.className = 'gallery-thumbnail';
        if (index === currentIndex) {
            thumb.classList.add('active');
        }
        thumb.addEventListener('click', () => {
            currentIndex = index;
            renderGallery();
        });
        
        thumbnailsContainer.appendChild(thumb);
    });
}

// Navigate to previous photo
function previousPhoto() {
    if (currentIndex > 0) {
        currentIndex--;
        renderGallery();
    }
}

// Navigate to next photo
function nextPhoto() {
    if (currentIndex < currentGallery.photos.length - 1) {
        currentIndex++;
        renderGallery();
    }
}

// Event listeners for gallery buttons
document.querySelectorAll('.gallery-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const galleryName = btn.getAttribute('data-gallery');
        openGallery(galleryName);
    });
});

// Event listeners for modal controls
modalClose.addEventListener('click', closeGallery);
prevBtn.addEventListener('click', previousPhoto);
nextBtn.addEventListener('click', nextPhoto);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeGallery();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeGallery();
            break;
        case 'ArrowLeft':
            previousPhoto();
            break;
        case 'ArrowRight':
            nextPhoto();
            break;
    }
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next photo
            nextPhoto();
        } else {
            // Swipe right - previous photo
            previousPhoto();
        }
    }
}

console.log('%c📸 Photo Gallery System Loaded!', 'font-size: 14px; font-weight: bold; color: #10b981;');
console.log('%cTo add photos: Place images in images/dell/, images/education/ folders', 'font-size: 12px; color: #6b7280;');
