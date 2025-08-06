// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('backToTop');
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-container input');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.resource-content');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Search Functionality
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        // In a real implementation, this would search through your resources
        alert(`Searching for: ${searchTerm}`);
        // You would typically filter and display results here
    }
});

// Allow search on Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Tab Functionality
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding content
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Sample video data (in a real app, this would come from an API)
const sampleVideos = [
    {
        id: 1,
        title: 'Introduction to Thermodynamics',
        instructor: 'Dr. Smith',
        description: 'Learn the basic concepts of thermodynamics including energy, work, and heat transfer.',
        duration: '45m',
        rating: '4.8',
        thumbnail: 'https://via.placeholder.com/300x169',
        url: '#'
    },
    // Add more sample videos as needed
];

// Function to generate video cards
function generateVideoCards(videos, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    container.innerHTML = videos.map(video => `
        <div class="course-card">
            <div class="course-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
                <div class="play-icon"><i class="fas fa-play"></i></div>
            </div>
            <div class="course-info">
                <h3>${video.title}</h3>
                <p class="instructor">By ${video.instructor}</p>
                <p class="description">${video.description}</p>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${video.duration}</span>
                    <span><i class="far fa-star"></i> ${video.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Generate sample video cards
    generateVideoCards(sampleVideos, '.course-grid');
    
    // Set current year in footer
    document.querySelector('.footer-bottom p').textContent = `\u00A9 ${new Date().getFullYear()} CHBE Resources. All rights reserved.`;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Account for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // In a real app, you would send this to your server
        alert(`Thank you for subscribing with ${email}! You'll receive updates soon.`);
        newsletterForm.reset();
    });
}

// Lazy loading for images (for better performance)
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
}

// Add active class to current navigation link
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
