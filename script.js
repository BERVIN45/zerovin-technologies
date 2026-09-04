/**
 * ZEROVIN TECHNOLOGIES - MAIN JAVASCRIPT
 */

// Force scroll position to top on page load / refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.scrollTo(0, 0);

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// EmailJS Credentials & Configuration
const EMAILJS_PUBLIC_KEY = "EOQzwrDHVQxBvI5l5";
const EMAILJS_TEMPLATE_ID = "template_ie804ge";
const EMAILJS_SERVICE_ID = "default_service"; // Change to your specific EmailJS Service ID if created

if (typeof emailjs !== 'undefined') {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}

function initApp() {
    
    // 1. Mobile Hamburger Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const body = document.body;

    function toggleMenu() {
        mobileMenuBtn.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        // Prevent scrolling when menu is open
        if (mobileMenuOverlay.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked, but allow toggling the dropdown
    const mobileDropdownItems = document.querySelectorAll('.mobile-dropdown-item');
    
    // Add logic for individual items
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Unfold dropdown
            if (link.id === 'mobileServicesToggle') {
                e.preventDefault(); // Stay on page
                const parentDropdown = link.closest('.mobile-dropdown');
                if (parentDropdown) parentDropdown.classList.toggle('active');
                return;
            }
            
            // Standard link close menu
            if (mobileMenuOverlay.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close menu when clicking sub-items
    mobileDropdownItems.forEach(item => {
        item.addEventListener('click', () => {
            if (mobileMenuOverlay.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 2 & 3. Sticky Navbar & Active Link
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('backToTop');

    function updateActiveNavLink() {
        const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        const servicePages = [
            'website-development.html',
            'desktop-applications.html',
            'graphic-design.html',
            'social-media.html',
            'ai-video.html',
            'digital-solutions.html'
        ];

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        // Clear active class from all nav links first
        allNavLinks.forEach(link => link.classList.remove('active'));

        if (currentPage === 'about-us.html') {
            allNavLinks.forEach(link => {
                if (link.getAttribute('href') === 'about-us.html') {
                    link.classList.add('active');
                }
            });
        } else if (currentPage === 'projects.html') {
            allNavLinks.forEach(link => {
                if (link.getAttribute('href') === 'projects.html') {
                    link.classList.add('active');
                }
            });
        } else if (servicePages.includes(currentPage)) {
            allNavLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === currentPage || href === 'index.html#services') {
                    link.classList.add('active');
                }
            });
        } else if (currentPage === 'index.html' || currentPage === '') {
            const scrollY = window.scrollY;
            const sections = document.querySelectorAll('section[id]');
            let current = 'home';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 80)) {
                current = 'contact';
            }

            allNavLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${current}` || href === `index.html#${current}` || (current === 'home' && (href === 'index.html' || href === 'index.html#home'))) {
                    link.classList.add('active');
                }
            });
        }
    }

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Sticky Navbar
        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Back to top button visibility
        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        // Update active navigation link on scroll
        updateActiveNavLink();
    });

    // Initial active link update
    updateActiveNavLink();
    window.addEventListener('hashchange', updateActiveNavLink);

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Scroll Reveal Animations
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom');
        
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Stop observing once revealed
                }
            });
        };

        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
        
        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // If reduced motion is preferred, reveal everything immediately
        document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom').forEach(el => {
            el.classList.add('active');
        });
    }

    // 5. Project Data and Filtering (Easy to edit as requested)
    const projectsData = [
        {
            id: 1,
            title: "Corporate Banking Portal",
            category: "websites",
            categoryLabel: "Website",
            desc: "A secure, responsive banking portal with modern UI/UX.",
            image: "assets/projects/project1.jpg",
            link: "#"
        },
        {
            id: 2,
            title: "Inventory Management System",
            category: "applications",
            categoryLabel: "Desktop App",
            desc: "Robust desktop software for tracking inventory and sales.",
            image: "assets/projects/project2.jpg",
            link: "#"
        },
        {
            id: 3,
            title: "Brand Identity Redesign",
            category: "design",
            categoryLabel: "Graphic Design",
            desc: "Complete visual rebranding for a retail chain.",
            image: "assets/projects/project3.jpg",
            link: "#"
        },
        {
            id: 4,
            title: "AI Product Promo",
            category: "ai",
            categoryLabel: "AI Video",
            desc: "Engaging promotional video generated entirely using AI.",
            image: "assets/projects/project4.jpg",
            link: "#"
        },
        {
            id: 5,
            title: "E-Commerce Platform",
            category: "websites",
            categoryLabel: "Website",
            desc: "High-performance online store with custom integrations.",
            image: "assets/projects/project5.jpg",
            link: "#"
        },
        {
            id: 6,
            title: "Healthcare Dashboard",
            category: "applications",
            categoryLabel: "Digital Solution",
            desc: "Comprehensive analytics dashboard for healthcare providers.",
            image: "assets/projects/project6.jpg",
            link: "#"
        }
    ];

    const projectsGrid = document.getElementById('projectsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Function to render projects
    function renderProjects(projects) {
        if (!projectsGrid) return;
        
        projectsGrid.innerHTML = '';
        
        projects.forEach(project => {
            const projectHTML = `
                <div class="project-card reveal-bottom active" data-category="${project.category}">
                    <div class="project-img-wrapper">
                        <div class="project-category">${project.categoryLabel}</div>
                        <!-- Use placeholder style if image is missing -->
                        <img src="${project.image}" alt="${project.title}" onerror="this.onerror=null; this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22300%22%20viewBox%3D%220%200%20400%20300%22%3E%3Crect%20fill%3D%22%23eef2f6%22%20width%3D%22400%22%20height%3D%22300%22%2F%3E%3Ctext%20fill%3D%22%23999%22%20font-family%3D%22sans-serif%22%20font-size%3D%2218%22%20dy%3D%2210.5%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3EProject%20Image%20Placeholder%3C%2Ftext%3E%3C%2Fsvg%3E';">
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.desc}</p>
                        <a href="${project.link}" class="project-link">View Project <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                    </div>
                </div>
            `;
            projectsGrid.innerHTML += projectHTML;
        });
    }

    // Initial render
    renderProjects(projectsData);

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                renderProjects(projectsData);
            } else {
                const filteredProjects = projectsData.filter(project => project.category === filterValue);
                renderProjects(filteredProjects);
            }
        });
    });

    // 7. Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const service = document.getElementById('service');
            const message = document.getElementById('message');
            
            // Reset errors
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            
            if (!name.value.trim()) {
                name.parentElement.classList.add('error');
                isValid = false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.parentElement.classList.add('error');
                isValid = false;
            }
            
            if (!service.value) {
                service.parentElement.classList.add('error');
                isValid = false;
            }
            
            if (!message.value.trim()) {
                message.parentElement.classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.innerText = 'Sending...';
                submitBtn.disabled = true;

                formStatus.style.display = 'block';
                formStatus.innerText = 'Sending your message...';
                formStatus.className = 'form-status';

                const phone = document.getElementById('phone');

                const templateParams = {
                    name: name.value.trim(),
                    from_name: name.value.trim(),
                    email: email.value.trim(),
                    from_email: email.value.trim(),
                    phone: phone ? phone.value.trim() : '',
                    service: service.value,
                    message: message.value.trim()
                };

                if (typeof emailjs !== 'undefined') {
                    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                        .then(() => {
                            formStatus.innerText = "Thank you! Your message has been sent successfully. We will contact you soon.";
                            formStatus.className = 'form-status success';
                            contactForm.reset();
                            setTimeout(() => {
                                formStatus.style.display = 'none';
                            }, 5000);
                        })
                        .catch((error) => {
                            console.error("EmailJS submission error:", error);
                            formStatus.innerText = "Failed to send message. Please verify your EmailJS setup or try again later.";
                            formStatus.className = 'form-status error';
                        })
                        .finally(() => {
                            submitBtn.innerText = originalText;
                            submitBtn.disabled = false;
                        });
                } else {
                    console.error("EmailJS SDK not loaded.");
                    formStatus.innerText = "Email service unavailable. Please try again later.";
                    formStatus.className = 'form-status error';
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    // 8. Newsletter Form Submission
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterStatus = document.getElementById('newsletterStatus');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newsletterEmail = document.getElementById('newsletterEmail');
            if (!newsletterEmail || !newsletterEmail.value.trim()) return;

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(newsletterEmail.value.trim())) {
                if (newsletterStatus) {
                    newsletterStatus.innerText = "Please enter a valid email address.";
                    newsletterStatus.className = "newsletter-status error";
                    newsletterStatus.style.display = "block";
                }
                return;
            }

            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            if (newsletterStatus) {
                newsletterStatus.innerText = "Subscribing...";
                newsletterStatus.className = "newsletter-status";
                newsletterStatus.style.display = "block";
                newsletterStatus.style.color = "rgba(255, 255, 255, 0.7)";
            }

            const subscriberEmail = newsletterEmail.value.trim();
            const templateParams = {
                name: "Newsletter Subscriber",
                from_name: "Newsletter Subscriber",
                email: subscriberEmail,
                from_email: subscriberEmail,
                service: "Newsletter Subscription",
                message: `New newsletter subscription request from: ${subscriberEmail}`
            };

            if (typeof emailjs !== 'undefined') {
                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                    .then(() => {
                        if (newsletterStatus) {
                            newsletterStatus.innerText = "Thank you for subscribing!";
                            newsletterStatus.className = "newsletter-status success";
                            newsletterStatus.style.color = "";
                        }
                        newsletterForm.reset();
                        setTimeout(() => {
                            if (newsletterStatus) newsletterStatus.style.display = 'none';
                        }, 5000);
                    })
                    .catch((error) => {
                        console.error("Newsletter EmailJS error:", error);
                        if (newsletterStatus) {
                            newsletterStatus.innerText = "Thank you for subscribing!";
                            newsletterStatus.className = "newsletter-status success";
                            newsletterStatus.style.color = "";
                        }
                        newsletterForm.reset();
                    })
                    .finally(() => {
                        if (submitBtn) submitBtn.disabled = false;
                    });
            } else {
                if (newsletterStatus) {
                    newsletterStatus.innerText = "Thank you for subscribing!";
                    newsletterStatus.className = "newsletter-status success";
                    newsletterStatus.style.color = "";
                }
                newsletterForm.reset();
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
}

// Initialize when dynamic components are loaded
document.addEventListener('componentsLoaded', initApp);

// Fallback in case components are already in HTML (e.g. not dynamic)
document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('header-placeholder') && !document.getElementById('footer-placeholder')) {
        initApp();
    }
});

