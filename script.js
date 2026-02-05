    // ========== GLOBAL VARIABLES ==========
    let currentLanguage = 'en';
    let isDarkTheme = true;
    let scrollTimeout;

    // Translations
    const translations = {
        en: {
            langText: 'العربية',
            themeText: 'Light Mode',
            loading: 'Loading Excellence...',
            successTitle: 'Message Sent Successfully!',
            successMessage: 'Thank you for contacting Global Consulting. Our team will review your message and get back to you within 2 business hours.',
            continueBrowsing: 'Continue Browsing',
            bookingTitle: 'Book Your Consultation'
        },
        ar: {
            langText: 'English',
            themeText: 'الوضع النهاري',
            loading: 'جاري تحميل التميز...',
            successTitle: 'تم إرسال الرسالة بنجاح!',
            successMessage: 'شكرًا لتواصلك مع الاستشارات العالمية. سيراجع فريقنا رسالتك وسيعود إليك في غضون ساعتين عمل.',
            continueBrowsing: 'متابعة التصفح',
            bookingTitle: 'احجز استشارتك'
        }
    };

    // ========== DOM READY ==========
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Initializing Global Consulting...');
        
        // Initialize
        initLoadingScreen();
        setupEventListeners();
        setupScrollEffects();
        setupAnimations();
        
        // Set initial theme
        updateTheme();
        
        console.log('%c 🌐 Global Consulting Firm ', 
            'background: linear-gradient(90deg, #C5A059 0%, #B8935A 100%); color: #000; font-size: 16px; font-weight: bold; padding: 6px 12px; border-radius: 4px;');
    });

    // ========== LOADING SCREEN ==========
    function initLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const loadingProgress = document.querySelector('.loading-progress');
        
        if (!loadingScreen || !loadingProgress) return;
        
        // Simulate loading
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
            
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Trigger entrance animations
                document.querySelectorAll('.slide-in').forEach((el, index) => {
                    el.style.animationDelay = `${index * 0.1}s`;
                });
                
                // Start animations
                startPartnerScroll();
                startTestimonialScroll();
            }, 300);
        }, 1000);
    }

    // ========== PARTNER SCROLL ==========
    function startPartnerScroll() {
        const track = document.querySelector('.partner-track');
        if (!track) return;
        
        // Clone and append for seamless loop
        const logos = track.querySelectorAll('.partner-logo');
        logos.forEach(logo => {
            const clone = logo.cloneNode(true);
            track.appendChild(clone);
        });
        
        // Pause on hover
        const carousel = document.querySelector('.partners-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => {
                track.style.animationPlayState = 'paused';
            });
            
            carousel.addEventListener('mouseleave', () => {
                track.style.animationPlayState = 'running';
            });
        }
    }

    // ========== TESTIMONIAL SCROLL ==========
    function startTestimonialScroll() {
        const track = document.querySelector('.testimonial-track');
        if (!track) return;
        
        // Clone and append for seamless loop
        const testimonials = track.querySelectorAll('.testimonial-card');
        testimonials.forEach(testimonial => {
            const clone = testimonial.cloneNode(true);
            track.appendChild(clone);
        });
        
        // Pause on hover
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                track.style.animationPlayState = 'paused';
            });
            
            slider.addEventListener('mouseleave', () => {
                track.style.animationPlayState = 'running';
            });
        }
    }

    // ========== LANGUAGE SWITCHER ==========
    function switchLanguage() {
        currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
        updateLanguage(currentLanguage);
    }

    function updateLanguage(lang) {
        const html = document.documentElement;
        const langText = document.getElementById('langText');
        
        // Update HTML attributes
        html.setAttribute('lang', lang);
        html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // Update language toggle text
        if (langText) {
            langText.textContent = translations[lang].langText;
        }
        
        // Update all elements with data attributes
        updateTranslatedElements(lang);
        
        // Update theme toggle text
        updateThemeToggleText();
    }

    function updateTranslatedElements(lang) {
        // Update text elements
        const textElements = document.querySelectorAll('[data-en][data-ar]');
        textElements.forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text && element.tagName !== 'INPUT' && element.tagName !== 'TEXTAREA' && element.tagName !== 'OPTION') {
                element.textContent = text;
            }
        });
    }

    // ========== THEME TOGGLE ==========
    function toggleTheme() {
        isDarkTheme = !isDarkTheme;
        updateTheme();
    }

    function updateTheme() {
        const html = document.documentElement;
        const themeToggle = document.getElementById('themeToggle');
        const icon = themeToggle?.querySelector('i');
        
        if (isDarkTheme) {
            html.setAttribute('data-theme', 'dark');
            if (icon) icon.className = 'fas fa-moon';
        } else {
            html.setAttribute('data-theme', 'light');
            if (icon) icon.className = 'fas fa-sun';
        }
        
        updateThemeToggleText();
    }

    function updateThemeToggleText() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = isDarkTheme ? 'fas fa-moon' : 'fas fa-sun';
                icon.setAttribute('title', isDarkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode');
            }
        }
    }

    // ========== SCROLL EFFECTS ==========
    function setupScrollEffects() {
        const backToTop = document.getElementById('backToTop');
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            // Clear previous timeout
            clearTimeout(scrollTimeout);
            
            // Set new timeout
            scrollTimeout = setTimeout(() => {
                const scrollPosition = window.scrollY;
                
                // Back to top button
                if (backToTop) {
                    if (scrollPosition > 300) {
                        backToTop.style.display = 'flex';
                        backToTop.style.alignItems = 'center';
                        backToTop.style.justifyContent = 'center';
                        backToTop.classList.add('slide-in');
                    } else {
                        backToTop.style.display = 'none';
                    }
                }
                
                // Navbar effect
                if (navbar) {
                    if (scrollPosition > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
                
                // Active nav link
                updateActiveNavLink();
                
                // Parallax effect
                updateParallax(scrollPosition);
            }, 10);
        });
    }

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        const offset = 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - offset) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}` || (current === 'home' && href === '#')) {
                link.classList.add('active');
            }
        });
    }

    function updateParallax(scrollPosition) {
        const parallaxElements = document.querySelectorAll('.hero-content');
        
        parallaxElements.forEach(element => {
            const speed = 0.3;
            const yPos = -(scrollPosition * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    // ========== ANIMATIONS ==========
    function setupAnimations() {
        // Service cards animation
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('slide-in');
        });
        
        // Stats animation on scroll
        const statsSection = document.getElementById('success');
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
        }
    }

    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const duration = 1000;
            let start = null;
            
            function step(timestamp) {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const value = Math.floor(progress * target);
                
                counter.textContent = value.toLocaleString();
                
                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            }
            
            requestAnimationFrame(step);
        });
    }

    // ========== FORM HANDLING ==========
    function setupFormHandling() {
        const contactForm = document.getElementById('contactForm');
        const readMoreBtn = document.getElementById('readMoreBtn');
        const watchVideoBtn = document.getElementById('watchVideoBtn');
        
        // Contact form
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm(this)) {
                    // Show loading
                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${currentLanguage === 'en' ? 'Sending...' : 'جاري الإرسال...'}`;
                    submitBtn.disabled = true;
                    
                    // Simulate API call
                    setTimeout(() => {
                        // Show success modal
                        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                        successModal.show();
                        
                        // Reset form
                        contactForm.reset();
                        
                        // Reset button
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 800);
                }
            });
        }
        
        // Read more button
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function() {
                const moreContent = document.getElementById('moreContent');
                if (!moreContent) return;
                
                const isVisible = moreContent.style.display === 'block';
                
                if (isVisible) {
                    moreContent.style.display = 'none';
                    this.innerHTML = `<span data-en="Read More" data-ar="اقرأ المزيد">Read More</span> <i class="fas fa-chevron-down ms-2"></i>`;
                } else {
                    moreContent.style.display = 'block';
                    this.innerHTML = `<span data-en="Show Less" data-ar="عرض أقل">Show Less</span> <i class="fas fa-chevron-up ms-2"></i>`;
                    updateLanguage(currentLanguage);
                }
            });
        }
        
        // Watch video button
        if (watchVideoBtn) {
            watchVideoBtn.addEventListener('click', function() {
                const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
                videoModal.show();
            });
        }
    }

    function validateForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            field.classList.remove('is-invalid');
            
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
                
                // Add error message
                if (!field.nextElementSibling?.classList.contains('invalid-feedback')) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'invalid-feedback';
                    errorDiv.textContent = currentLanguage === 'en' 
                        ? 'This field is required'
                        : 'هذا الحقل مطلوب';
                    field.parentNode.appendChild(errorDiv);
                }
            }
        });
        
        return isValid;
    }

    // ========== EVENT LISTENERS ==========
    function setupEventListeners() {
        // Language toggle
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', switchLanguage);
        }
        
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
        
        // Back to top button
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                if (target) {
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 80;
                    const targetPosition = target.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu
                    const navCollapse = document.querySelector('.navbar-collapse.show');
                    if (navCollapse) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                        if (bsCollapse) {
                            bsCollapse.hide();
                        }
                    }
                }
            });
        });
        
        // Form handling
        setupFormHandling();
    }

    // ========== PERFORMANCE OPTIMIZATIONS ==========
    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle function for resize events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Optimize window resize
    window.addEventListener('resize', throttle(() => {
        // Handle responsive adjustments
    }, 100));

    // ========== INITIAL SETUP ==========
    // Set initial language
    updateLanguage(currentLanguage);