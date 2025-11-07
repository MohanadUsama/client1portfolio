document.addEventListener('DOMContentLoaded', function() {
    
    // ======== GSAP PLUGIN REGISTRATION ========
    gsap.registerPlugin(ScrollTrigger);

    // ======== MOBILE NAVIGATION TOGGLE ========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    
    // ======== GSAP ANIMATIONS ========

    // 1. Hero Section Load-in Animation
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl
        .from('.hero-content .hero-intro', { duration: 0.6, y: 30, opacity: 0, ease: 'power3.out' })
        .from('.hero-content h1', { duration: 0.8, y: 30, opacity: 0, ease: 'power3.out' }, '-=0.4')
        .from('.hero-content .subtitle', { duration: 0.8, y: 20, opacity: 0, ease: 'power3.out' }, '-=0.6')
        .from('.hero-content .description', { duration: 0.8, y: 20, opacity: 0, ease: 'power3.out' }, '-=0.6')
        .from('.hero-buttons .btn', { duration: 0.5, y: 20, opacity: 0, stagger: 0.2, ease: 'power3.out' }, '-=0.5');

    // 2. Animate Section Titles on Scroll
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 90%', // When top of trigger is 90% from top of viewport
                toggleActions: 'play none none none' // Play once on enter
            }
        });
    });

    // 3. About Section Animation
    gsap.from('.about-image', {
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about-container',
            start: 'top 80%',
        }
    });
    
    gsap.from('.about-text > *', {
        duration: 0.8,
        y: 40,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about-text',
            start: 'top 80%',
        }
    });

    // 4. Experience Timeline Animation
    gsap.utils.toArray('.timeline-item').forEach(item => {
        gsap.from(item, {
            duration: 1,
            x: item.classList.contains('timeline-item-odd') ? -150 : 150,
            opacity: 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
            }
        });
    });

    // 5. Projects Grid Animation
    gsap.from('.project-card', {
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.project-grid',
            start: 'top 80%',
        }
    });

    // 6. Skills Grid Animation
    gsap.from('.skill-category', {
        duration: 0.8,
        y: 60,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.skills-container',
            start: 'top 80%',
        }
    });

    // 7. Contact Section Animation
    gsap.from('.contact-item', {
        duration: 0.7,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
        }
    });

});