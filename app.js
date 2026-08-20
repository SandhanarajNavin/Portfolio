document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Navigation Header Effects on Scroll
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 3. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuToggleIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');

            // Swap Menu / Close icon
            if (menuToggleIcon && typeof lucide !== 'undefined') {
                const isOpen = navMenu.classList.contains('open');
                menuToggleIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
                lucide.createIcons({
                    attrs: {
                        id: 'menu-icon'
                    },
                    nameAttr: 'data-lucide',
                    icons: lucide.icons
                });
            }
        });

        // Close menu when clicking nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                if (menuToggleIcon && typeof lucide !== 'undefined') {
                    menuToggleIcon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons({
                        attrs: {
                            id: 'menu-icon'
                        },
                        nameAttr: 'data-lucide',
                        icons: lucide.icons
                    });
                }
            });
        });
    }

    // 4. Scroll Active Section Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeScrollSpy = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Shift trigger threshold slightly for better UX
            if (window.scrollY >= (sectionTop - varHeaderHeight() - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };

    function varHeaderHeight() {
        return header ? header.offsetHeight : 80;
    }

    window.addEventListener('scroll', activeScrollSpy);
    activeScrollSpy(); // Initial check

    // 5. Typing Text Animation Effect
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const roles = [
            'Full-Stack Developer',
            'React & Node.js Developer',
            'Generative AI Specialist',
            'Wordpress Developer'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const type = () => {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // Speed up deleting
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; // Normal typing speed
            }

            // Word completed, pause before deleting
            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typeSpeed = 1800; // Pause at full word
            }
            // Word deleted, move to next role
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500; // Pause before typing next word
            }

            setTimeout(type, typeSpeed);
        };

        // Start typing loop
        setTimeout(type, 1000);
    }

    // 6. Interactive Projects Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const projectCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || projectCategory === filterValue) {
                    // Reset display and animate in
                    card.style.display = 'flex';
                    card.classList.remove('fade-out');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    // Fade out and hide
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    card.classList.add('fade-out');
                    setTimeout(() => {
                        if (card.classList.contains('fade-out')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });

    // 7. Contact Form Simulation & Feedback
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Set Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i data-lucide="loader" class="icon-right animate-spin"></i> Sending...';
            if (typeof lucide !== 'undefined') {
                lucide.createIcons({
                    attrs: {
                        class: 'icon-right animate-spin'
                    },
                    nameAttr: 'data-lucide',
                    icons: lucide.icons
                });
            }
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';

            // Simulate form submission API call
            setTimeout(() => {
                // Success path
                formFeedback.textContent = 'Message sent successfully! Thank you for reaching out.';
                formFeedback.classList.add('success');

                // Clear fields
                contactForm.reset();

                // Reset button text and state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formFeedback.style.opacity = '0';
                    setTimeout(() => {
                        formFeedback.textContent = '';
                        formFeedback.style.opacity = '1';
                        formFeedback.className = 'form-feedback';
                    }, 300);
                }, 5000);

            }, 1500);
        });
    }
});
