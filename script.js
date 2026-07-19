/**
 * LUMIÈRE ÉCLAT - Premium JavaScript Architecture 2026
 * Pure Vanilla JS | Performance Optimized
 * Author: MK Web Studio
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initNavigation();
    initThemeToggle();
    initScrollProgress();
    initIntersectionObserver();
    initAccordions();
    initCounters();
    initRippleEffect();
    initFormHandling();
    initFloatingButtons();
});

/* --- 1. Loading Screen --- */
function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            document.body.style.overflow = 'visible';
        }, 2000); // Matches CSS loader-bar animation
    });
}

/* --- 2. Custom Cursor --- */
function initCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with slight delay (Modern 2026 feel)
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect for interactive elements
    const links = document.querySelectorAll('a, button, .accordion-header, .faq-question');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.background = 'rgba(212, 175, 55, 0.1)';
            cursorOutline.style.borderColor = 'transparent';
        });
        link.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.background = 'transparent';
            cursorOutline.style.borderColor = 'var(--primary)';
        });
    });
}

/* --- 3. Sticky Navigation & Mobile Toggle --- */
function initNavigation() {
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('mobile-active');
        
        // Inline style toggle for mobile visibility since CSS hides it
        if(navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '80px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.background = 'var(--card-bg)';
            navMenu.style.padding = '2rem';
            navMenu.style.backdropFilter = 'blur(15px)';
        }
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            if (window.innerWidth <= 992) {
                navMenu.style.display = 'none';
                mobileToggle.classList.remove('active');
            }
        });
    });
}

/* --- 4. Dark/Light Mode Toggle --- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage
    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        body.classList.remove('dark-mode');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        body.classList.toggle('dark-mode');
        
        const mode = body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', mode);
    });
}

/* --- 5. Scroll Progress Bar --- */
function initScrollProgress() {
    const progress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollTop = document.documentElement.scrollTop;
        const width = (scrollTop / height) * 100;
        progress.style.width = `${width}%`;
    });
}

/* --- 6. Intersection Observer (Reveal Animations) --- */
function initIntersectionObserver() {
    const options = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                // If it's a counter, trigger counting
                if (entry.target.classList.contains('counter')) {
                    startCounter(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, options);

    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-zoom, .reveal-slide-left, .reveal-slide-right, .counter');
    revealElements.forEach(el => observer.observe(el));
}

/* --- 7. Accordion Functionality --- */
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header, .faq-question');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const parent = header.parentElement;
            const isActive = parent.classList.contains('active');
            
            // Close all other items
            const allItems = parent.parentElement.querySelectorAll('.accordion-item, .faq-item');
            allItems.forEach(item => item.classList.remove('active'));
            
            // Toggle current
            if (!isActive) {
                parent.classList.add('active');
            }
        });
    });
}

/* --- 8. Animated Counters --- */
function startCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCount = () => {
        current += increment;
        if (current < target) {
            el.innerText = Math.ceil(current).toLocaleString();
            requestAnimationFrame(updateCount);
        } else {
            el.innerText = target.toLocaleString() + (target === 15 ? '+' : '');
        }
    };
    updateCount();
}

/* --- 9. Button Ripple Effect --- */
function initRippleEffect() {
    const buttons = document.querySelectorAll('.ripple');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            
            const ripple = document.createElement('span');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple-span');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* --- 10. Form Handling --- */
function initFormHandling() {
    const form = document.getElementById('contactForm');
    if(!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Sending...';
        btn.disabled = true;

        // Simulate API Call
        setTimeout(() => {
            btn.style.background = '#25d366';
            btn.innerText = 'Message Sent Successfully!';
            form.reset();
            
            setTimeout(() => {
                btn.style.background = '';
                btn.innerText = originalText;
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

/* --- 11. Floating Buttons & Back to Top --- */
function initFloatingButtons() {
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Add smooth scroll for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});