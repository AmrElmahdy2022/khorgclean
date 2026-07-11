/* ============================================
   شركة النظافة الأولى بالخرج - Main Script
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ---- Current Year in Footer ----
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // ---- Mobile Menu Toggle ----
    var menuToggle = document.getElementById('menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var hamburgerIcon = menuToggle ? menuToggle.querySelector('.hamburger-icon') : null;
    var closeIcon = menuToggle ? menuToggle.querySelector('.close-icon') : null;

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            var isOpen = !mobileMenu.classList.contains('hidden');
            if (isOpen) {
                mobileMenu.classList.add('hidden');
                hamburgerIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            } else {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('mobile-menu-open');
                hamburgerIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            }
        });

        // Close mobile menu on link click
        var mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('mobile-menu-open');
                hamburgerIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
        });
    }

    // ---- Navbar Scroll Effect ----
    var navbar = document.getElementById('navbar');
    var navLinks = document.querySelectorAll('.nav-link');

    function handleScroll() {
        var scrollY = window.scrollY || window.pageYOffset;

        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        // Active nav link based on scroll position
        var sections = document.querySelectorAll('section[id]');
        var scrollPos = scrollY + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Back to top button
        var backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            if (scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run once on load

    // ---- Back to Top Click ----
    var backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- Counter Animation ----
    function animateCounter(el) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;

        var duration = 2000;
        var start = 0;
        var startTime = null;

        function easeOutCubic(t) {
            return 1 - Math.pow(1 - t, 3);
        }

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var easedProgress = easeOutCubic(progress);
            var current = Math.floor(easedProgress * target);
            el.textContent = current.toLocaleString('ar-SA');
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target.toLocaleString('ar-SA') + '+';
            }
        }

        requestAnimationFrame(step);
    }

    // ---- Intersection Observer for Animations ----
    var animatedElements = [];

    var observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var el = entry.target;

                // Counter animation
                if (el.hasAttribute('data-count') && animatedElements.indexOf(el) === -1) {
                    animatedElements.push(el);
                    animateCounter(el);
                }

                // Fade animations
                if (el.classList.contains('fade-up') ||
                    el.classList.contains('fade-right') ||
                    el.classList.contains('fade-left') ||
                    el.classList.contains('scale-in')) {
                    el.classList.add('visible');
                }

                observer.unobserve(el);
            }
        });
    }, observerOptions);

    // Observe counters
    var counters = document.querySelectorAll('[data-count]');
    counters.forEach(function (counter) {
        observer.observe(counter);
    });

    // Observe elements with animation classes
    var animElements = document.querySelectorAll('.fade-up, .fade-right, .fade-left, .scale-in');
    animElements.forEach(function (el) {
        observer.observe(el);
    });

    // Auto-assign animation classes to sections
    var serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(function (card, index) {
        card.classList.add('fade-up', 'stagger-' + (index + 1));
        observer.observe(card);
    });

    var whyCards = document.querySelectorAll('.why-card');
    whyCards.forEach(function (card, index) {
        card.classList.add('scale-in', 'stagger-' + (index + 1));
        observer.observe(card);
    });

    var testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(function (card, index) {
        card.classList.add('fade-up', 'stagger-' + (index + 1));
        observer.observe(card);
    });

    // ---- Contact Form Handling ----
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var submitBtn = contactForm.querySelector('button[type="submit"]');
            var originalText = submitBtn.innerHTML;

            // Simple validation
            var name = document.getElementById('name').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var service = document.getElementById('service').value;

            if (!name || !phone || !service) {
                showFormMessage(contactForm, 'error', 'يرجى ملء جميع الحقول المطلوبة');
                return;
            }

            if (phone.length < 10) {
                showFormMessage(contactForm, 'error', 'يرجى إدخال رقم جوال صحيح');
                return;
            }

            // Show loading state
            submitBtn.classList.add('btn-loading');
            submitBtn.innerHTML = '';

            // Simulate form submission
            setTimeout(function () {
                submitBtn.classList.remove('btn-loading');
                submitBtn.innerHTML = originalText;

                // Show success message
                showFormMessage(contactForm, 'success', 'تم إرسال طلبك بنجاح! سنتواصل معك في أقرب وقت ممكن.');

                // Reset form
                contactForm.reset();

                // Remove success message after delay
                setTimeout(function () {
                    var msg = contactForm.querySelector('.form-message');
                    if (msg) {
                        msg.style.opacity = '0';
                        setTimeout(function () { msg.remove(); }, 300);
                    }
                }, 5000);
            }, 1500);
        });
    }

    function showFormMessage(form, type, text) {
        // Remove existing message
        var existing = form.querySelector('.form-message');
        if (existing) existing.remove();

        var msgDiv = document.createElement('div');
        msgDiv.className = 'form-message mt-4 p-4 rounded-xl text-center font-medium transition-opacity duration-300';

        if (type === 'success') {
            msgDiv.classList.add('bg-green-50', 'text-green-700', 'border', 'border-green-200');
            msgDiv.innerHTML = '<svg class="w-6 h-6 mx-auto mb-2 text-green-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' + text;
        } else {
            msgDiv.classList.add('bg-red-50', 'text-red-700', 'border', 'border-red-200');
            msgDiv.innerHTML = '<svg class="w-6 h-6 mx-auto mb-2 text-red-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>' + text;
        }

        form.appendChild(msgDiv);
    }

    // ---- Smooth scroll for all anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});