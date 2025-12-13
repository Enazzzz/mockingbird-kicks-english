// Navigation Module - Handles navigation functionality
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollEffects();
        this.setupSmoothScrolling();
        this.updateActiveNavLink();
    }

    setupScrollEffects() {
        const nav = document.querySelector('.site-nav');
        if (!nav) return;

        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Add scrolled class for background changes
            if (scrollTop > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }

            // Update active navigation link based on scroll position
            this.updateActiveNavLink(scrollTop);

            lastScrollTop = scrollTop;
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    updateActiveNavLink(scrollTop = window.pageYOffset || document.documentElement.scrollTop) {
        const sections = document.querySelectorAll('main, section');
        const navLinks = document.querySelectorAll('.nav-link');

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;

            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentSection = section.id || section.className.split(' ')[0];
            }
        });

        // Remove active class from all links
        navLinks.forEach(link => link.classList.remove('active'));

        // Add active class to current section link
        const currentLink = document.querySelector(`.nav-link[href*="${currentSection}"]`);
        if (currentLink) {
            currentLink.classList.add('active');
        }
    }
}
