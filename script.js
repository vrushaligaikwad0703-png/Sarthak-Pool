// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const quoteForm = document.getElementById('quoteForm');
const newsletterForm = document.getElementById('newsletterForm');
const rippleContainer = document.getElementById('rippleContainer');
const particlesContainer = document.getElementById('particles');
const heroSlider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.slide');
const wordSwapper = document.querySelector('.word-swapper');
const words = document.querySelectorAll('.word');
const counters = document.querySelectorAll('.counter');
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Current slide indices
let currentSlide = 0;
let currentTestimonial = 0;

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Start animations after loading
        startParticles();
        startHeroSlider();
        startWordSwapper();
        startCounterAnimation();
    }, 1500);
});

// Create Floating Particles
function startParticles() {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
}

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    // Random size
    const size = Math.random() * 3 + 1;
    
    // Random animation duration
    const duration = Math.random() * 20 + 10;
    
    // Random delay
    const delay = Math.random() * 5;
    
    particle.style.left = `${x}vw`;
    particle.style.top = `${y}vh`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.animation = `floatParticle ${duration}s linear ${delay}s infinite`;
    
    particlesContainer.appendChild(particle);
}

// Add CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Ripple Effect
document.addEventListener('click', (e) => {
    createRipple(e.clientX, e.clientY);
});

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    rippleContainer.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(10, 25, 41, 0.98)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 25, 41, 0.95)';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hero Image Slider
function startHeroSlider() {
    setInterval(() => {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add active class to next slide
        slides[currentSlide].classList.add('active');
    }, 5000); // Change slide every 5 seconds
}

// Word Swapper Animation
function startWordSwapper() {
    let currentWordIndex = 0;
    
    setInterval(() => {
        // Remove active class from current word
        words[currentWordIndex].classList.remove('active');
        
        // Move to next word
        currentWordIndex = (currentWordIndex + 1) % words.length;
        
        // Add active class to next word
        words[currentWordIndex].classList.add('active');
    }, 2000); // Change word every 2 seconds
}

// Counter Animation
function startCounterAnimation() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe the hero section where counters are located
    const heroSection = document.querySelector('.hero-stats');
    if (heroSection) {
        observer.observe(heroSection);
    }
}

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        
        if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };
    
    updateCounter();
}

// Testimonial Slider
function updateTestimonialSlider() {
    const slideWidth = testimonialSlides[0].offsetWidth;
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * slideWidth}px)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialSlides.length) % testimonialSlides.length;
    updateTestimonialSlider();
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
    updateTestimonialSlider();
});

// Dot click events
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        updateTestimonialSlider();
    });
});

// Auto slide testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
    updateTestimonialSlider();
}, 6000); // Change every 6 seconds

// Form Submissions
quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    console.log('Quote Request Submitted:', { name, email, phone, service, message });
    
    // Show success message with animation
    const submitBtn = quoteForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
    submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)';
    
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        
        // Show alert
        alert(`Thank you ${name}! Your quote request has been submitted. We will contact you within 24 hours.`);
        
        // Reset form
        quoteForm.reset();
    }, 2000);
});

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    // In a real application, you would send this to a newsletter service
    console.log('Newsletter Subscription:', email);
    
    // Show success animation
    const submitBtn = newsletterForm.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i>';
    submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)';
    
    setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.background = '';
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.textContent = 'Thank you for subscribing!';
        successMsg.style.cssText = `
            position: absolute;
            bottom: -30px;
            left: 0;
            width: 100%;
            text-align: center;
            color: #4CAF50;
            font-weight: 600;
            font-size: 0.9rem;
        `;
        
        newsletterForm.appendChild(successMsg);
        
        setTimeout(() => {
            successMsg.remove();
        }, 3000);
    }, 1500);
    
    // Reset form
    emailInput.value = '';
});

// Animate elements on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .feature, .gallery-item, .info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize testimonial slider
    updateTestimonialSlider();
});

// Service card hover effect enhancement
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const glow = card.querySelector('.service-glow');
        if (glow) {
            glow.style.opacity = '0.1';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const glow = card.querySelector('.service-glow');
        if (glow) {
            glow.style.opacity = '0';
        }
    });
});

// Gallery item click for lightbox
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const galleryItem = btn.closest('.gallery-item');
        const imgSrc = galleryItem.querySelector('img').src;
        const title = galleryItem.querySelector('h4').textContent;
        const desc = galleryItem.querySelector('p').textContent;
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <img src="${imgSrc}" alt="${title}">
                <div class="lightbox-info">
                    <h3>${title}</h3>
                    <p>${desc}</p>
                    <a href="#contact" class="btn btn-sparkle">Book This Service</a>
                </div>
            </div>
        `;
        
        // Add styles for lightbox
        const lightboxStyles = document.createElement('style');
        lightboxStyles.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                background: var(--dark);
                border-radius: 20px;
                overflow: hidden;
                animation: zoomIn 0.3s ease;
            }
            
            @keyframes zoomIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            
            .lightbox-content img {
                width: 100%;
                max-height: 500px;
                object-fit: cover;
            }
            
            .lightbox-info {
                padding: 30px;
                text-align: center;
            }
            
            .lightbox-info h3 {
                color: var(--white);
                margin-bottom: 15px;
            }
            
            .lightbox-info p {
                color: rgba(255, 255, 255, 0.8);
                margin-bottom: 20px;
            }
            
            .lightbox-close {
                position: absolute;
                top: 20px;
                right: 20px;
                width: 40px;
                height: 40px;
                background: var(--gradient-accent);
                color: var(--white);
                border: none;
                border-radius: 50%;
                font-size: 1.5rem;
                cursor: pointer;
                z-index: 10;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        `;
        
        document.head.appendChild(lightboxStyles);
        document.body.appendChild(lightbox);
        
        // Close lightbox
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(lightbox);
            document.head.removeChild(lightboxStyles);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                document.body.removeChild(lightbox);
                document.head.removeChild(lightboxStyles);
            }
        });
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((el, index) => {
        const speed = index === 0 ? 0.3 : 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Water wave animation enhancement
const waterWave = document.querySelector('.water-wave');
if (waterWave) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        waterWave.style.backgroundPositionX = `${scrolled * 0.5}px`;
    });
}