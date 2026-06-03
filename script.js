document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. MOBILE NAVIGATION TOGGLE
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const body = document.body;

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            // Toggle active classes
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            
            // Prevent background scrolling when menu is open
            body.classList.toggle('menu-open');
        });

        // Close mobile menu when clicking a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
    }

    // ==========================================
    // 2. STICKY HEADER ON SCROLL
    // ==========================================
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    // ==========================================
    // 3. SMOOTH ANCHOR LINK INTERACTION
    // ==========================================
    const allLinks = document.querySelectorAll('a[href^="#"]');
    
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's just "#",s ignore it
            if (href === '#') return;
            
            e.preventDefault();
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});