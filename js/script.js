/* =========================================
   Portfolio JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const contactForm = document.getElementById('contactForm');
    const statNumbers = document.querySelectorAll('.stat-number');
    const revealElements = document.querySelectorAll('.reveal');

    // =========================================
    // Mobile Navigation Toggle
    // =========================================
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // =========================================
    // Navbar Scroll Effect
    // =========================================
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;

        // Back to top button visibility
        if (backToTop) {
            if (currentScroll > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        // Active nav link highlight
        updateActiveNavLink(currentScroll);
    });

    // =========================================
    // Active Nav Link Highlighting
    // =========================================
    function updateActiveNavLink(scrollY) {
        const sections = document.querySelectorAll('section[id]');
        const offset = 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - offset;
            const sectionBottom = sectionTop + section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // =========================================
    // Typing Animation
    // =========================================
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const titles = [
            'Backend Developer',
            'API Architect',
            'System Designer',
            'Open Source Contributor',
        ];
        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function type() {
            const fullTitle = titles[titleIndex];

            if (isDeleting) {
                currentText = fullTitle.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = fullTitle.substring(0, charIndex + 1);
                charIndex++;
            }

            typingText.textContent = currentText;

            let delay = 100;

            if (!isDeleting && charIndex === fullTitle.length) {
                delay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                delay = 500;
            }

            setTimeout(type, isDeleting ? 50 : delay);
        }

        type();
    }

    // =========================================
    // Project Filtering
    // =========================================
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // =========================================
    // Counter Animation for Stats
    // =========================================
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        statNumbers.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const step = Math.ceil(target / (duration / 16));
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + '+';
                    countersAnimated = true;
                    return;
                }
                counter.textContent = current;
                requestAnimationFrame(updateCounter);
            };

            updateCounter();
        });
    }

    // =========================================
    // Scroll Reveal Animations
    // =========================================
    function handleScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.stat-card, .skill-card, .project-card, .contact-item, .about-text p, .contact-form'
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classnavbarList.add('visible');
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';

                        // Trigger counter animation when stats section is visible
                        if (entry.target.classList.contains('stat-card')) {
                            animateCounters();
                        }
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    handleScrollReveal();

    // =========================================
    // Contact Form Handling
    // =========================================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.btn-primary');
            const originalText = submitBtn.innerHTML;

            // Disable and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                submitBtn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';

                // Reset form
                contactForm.reset();

                // Restore button after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.style.boxShadow = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });

        // Real-time form validation styling
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value.trim() && input.hasAttribute('required')) {
                    input.style.borderColor = 'var(--accent)';
                } else if (!input.value.trim() && input.hasAttribute('required')) {
                    input.style.borderColor = '';
                }
            });
        });
    }

    // =========================================
    // Smooth Scroll for Anchor Links
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }
        });
    });

    // =========================================
    // Newsletter Form
    // =========================================
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');

            if (input.value.trim()) {
                btn.innerHTML = '<i class="fas fa-check"></i>';
                input.value = '';
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
                }, 2000);
            }
        });
    }

    // =========================================
    // Parallax Effect on Hero (mouse move)
    // =========================================
    const heroSection = document.querySelector('.hero');
    if (heroSection && window.innerWidth > 768) {
        const profilePhoto = document.querySelector('.profile-photo');

        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;

            if (profilePhoto) {
                profilePhoto.style.transform = `translate(${x}px, ${y}px)`;
            }
        });

        heroSection.addEventListener('mouseleave', () => {
            if (profilePhoto) {
                profilePhoto.style.transform = 'translate(0, 0)';
            }
        });
    }

    // =========================================
    // Preloader / Initial Load Animation
    // =========================================
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');

    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 200);
    }

    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroImage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateY(0)';
        }, 400);
    }

    console.log('%cRahman Portfolio', 'font-size:24px; font-weight:bold; color:#0ea5e9;');
    console.log('%cBuilt with ❤️ and lots of ☕', 'font-size:14px; color:#94a3b8;');
});