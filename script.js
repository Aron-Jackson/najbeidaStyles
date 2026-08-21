/**
 * ========================================
 * NAJBEIDA STYLES - MAIN JAVASCRIPT FILE
 * ========================================
 * This file contains all the JavaScript functionality for the website.
 * It includes:
 * - Navigation & Menu
 * - Hero Slider
 * - Scroll Progress Bar
 * - Back to Top Button
 * - Statistics Counter Animation
 * - Testimonial Slider
 * - Gallery Filter & Lightbox
 * - Product Filters & Search
 * - Form Validation (Contact, Booking, Newsletter)
 * - FAQ Accordion
 * - Loading Screen
 * - Scroll Reveal Animations
 * - Sticky Header
 * - Smooth Scrolling
 * - And more...
 */

// ========================================
// DOCUMENT READY - INITIALIZE ALL
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========================================
    // LOADING SCREEN
    // ========================================
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                loadingScreen.classList.add('hidden');
            }, 800);
        });
    }

    // ========================================
    // NAVIGATION - HAMBURGER MENU
    // ========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && hamburger) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });

    // ========================================
    // STICKY HEADER
    // ========================================
    const header = document.getElementById('header');
    let lastScrollY = 0;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (header) {
            if (currentScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // ========================================
        // SCROLL PROGRESS BAR
        // ========================================
        const scrollProgress = document.getElementById('scrollProgress');
        if (scrollProgress) {
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollTop = window.scrollY;
            const progress = (scrollTop / scrollHeight) * 100;
            scrollProgress.style.width = progress + '%';
        }

        // ========================================
        // BACK TO TOP BUTTON
        // ========================================
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (currentScrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        lastScrollY = currentScrollY;
    });

    // ========================================
    // BACK TO TOP - CLICK EVENT
    // ========================================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // SEARCH BAR TOGGLE
    // ========================================
    const searchToggle = document.getElementById('searchToggle');
    const searchBar = document.getElementById('searchBar');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');

    if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', function() {
            searchBar.classList.toggle('open');
            if (searchBar.classList.contains('open')) {
                setTimeout(function() {
                    if (searchInput) searchInput.focus();
                }, 300);
            }
        });
    }

    if (searchClose && searchBar) {
        searchClose.addEventListener('click', function() {
            searchBar.classList.remove('open');
            if (searchInput) searchInput.value = '';
        });
    }

    // Close search with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchBar) {
            searchBar.classList.remove('open');
            if (searchInput) searchInput.value = '';
        }
    });

    // ========================================
    // HERO SLIDER
    // ========================================
    const heroSlides = document.querySelectorAll('.hero-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (!heroSlides.length) return;
        
        heroSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (dots[i]) dots[i].classList.remove('active');
        });
        
        // Loop slides
        if (index >= heroSlides.length) index = 0;
        if (index < 0) index = heroSlides.length - 1;
        currentSlide = index;
        
        heroSlides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto-play slider
    function startSlider() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    // Initialize slider
    if (heroSlides.length) {
        showSlide(0);
        startSlider();

        // Navigation buttons
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                stopSlider();
                nextSlide();
                startSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                stopSlider();
                prevSlide();
                startSlider();
            });
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                stopSlider();
                showSlide(index);
                startSlider();
            });
        });

        // Pause slider on hover
        const heroContainer = document.querySelector('.hero');
        if (heroContainer) {
            heroContainer.addEventListener('mouseenter', stopSlider);
            heroContainer.addEventListener('mouseleave', startSlider);
        }
    }

    // ========================================
    // STATISTICS COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        
        const statsSection = document.querySelector('.statistics');
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight - 100) {
            statsAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseFloat(stat.getAttribute('data-count'));
                const duration = 2000;
                const steps = 60;
                const stepTime = duration / steps;
                let current = 0;
                const increment = target / steps;
                
                const counter = setInterval(function() {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(counter);
                    }
                    // Format number
                    if (Number.isInteger(target)) {
                        stat.textContent = Math.floor(current).toLocaleString();
                    } else {
                        stat.textContent = current.toFixed(1);
                    }
                }, stepTime);
            });
        }
    }

    // Check stats on scroll
    window.addEventListener('scroll', animateStats);
    // Check on load
    setTimeout(animateStats, 500);

    // ========================================
    // TESTIMONIAL SLIDER
    // ========================================
    const testimonialTrack = document.getElementById('testimonialsTrack');
    const testimonialDots = document.querySelectorAll('#testimonialDots .dot');
    const prevTestimonial = document.getElementById('prevTestimonial');
    const nextTestimonial = document.getElementById('nextTestimonial');
    let currentTestimonial = 0;
    let testimonialInterval;

    if (testimonialTrack) {
        const testimonialCards = testimonialTrack.querySelectorAll('.testimonial-card');
        const totalCards = testimonialCards.length;
        let visibleCards = 3;
        let cardWidth = 0;

        // Calculate visible cards based on screen width
        function getVisibleCards() {
            if (window.innerWidth <= 480) return 1;
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 992) return 2;
            return 3;
        }

        function updateSlider() {
            visibleCards = getVisibleCards();
            const cardElements = testimonialTrack.querySelectorAll('.testimonial-card');
            if (!cardElements.length) return;
            
            cardWidth = cardElements[0].offsetWidth + 32; // width + margin
            const maxIndex = Math.max(0, totalCards - visibleCards);
            
            if (currentTestimonial > maxIndex) {
                currentTestimonial = maxIndex;
            }
            
            const translateX = -currentTestimonial * cardWidth;
            testimonialTrack.style.transform = 'translateX(' + translateX + 'px)';
            
            // Update dots
            const dotCount = Math.ceil(totalCards / visibleCards);
            testimonialDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentTestimonial);
            });
        }

        function nextTestimonialSlide() {
            const maxIndex = Math.max(0, totalCards - visibleCards);
            if (currentTestimonial < maxIndex) {
                currentTestimonial++;
            } else {
                currentTestimonial = 0;
            }
            updateSlider();
        }

        function prevTestimonialSlide() {
            if (currentTestimonial > 0) {
                currentTestimonial--;
            } else {
                const maxIndex = Math.max(0, totalCards - visibleCards);
                currentTestimonial = maxIndex;
            }
            updateSlider();
        }

        function startTestimonialSlider() {
            if (testimonialInterval) clearInterval(testimonialInterval);
            testimonialInterval = setInterval(nextTestimonialSlide, 4000);
        }

        function stopTestimonialSlider() {
            if (testimonialInterval) {
                clearInterval(testimonialInterval);
                testimonialInterval = null;
            }
        }

        // Initialize
        setTimeout(updateSlider, 100);
        startTestimonialSlider();

        // Controls
        if (nextTestimonial) {
            nextTestimonial.addEventListener('click', function() {
                stopTestimonialSlider();
                nextTestimonialSlide();
                startTestimonialSlider();
            });
        }

        if (prevTestimonial) {
            prevTestimonial.addEventListener('click', function() {
                stopTestimonialSlider();
                prevTestimonialSlide();
                startTestimonialSlider();
            });
        }

        // Dot navigation
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                stopTestimonialSlider();
                currentTestimonial = index;
                updateSlider();
                startTestimonialSlider();
            });
        });

        // Pause on hover
        const sliderContainer = document.querySelector('.testimonials-slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopTestimonialSlider);
            sliderContainer.addEventListener('mouseleave', startTestimonialSlider);
        }

        // Update on resize
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(updateSlider, 250);
        });
    }

    // ========================================
    // GALLERY FILTERS
    // ========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-masonry .gallery-item');

    if (filterBtns.length && galleryItems.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ========================================
    // GALLERY LIGHTBOX
    // ========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let lightboxImages = [];
    let currentLightboxIndex = 0;

    // Collect all gallery images
    document.querySelectorAll('.gallery-view-btn, .gallery-item img').forEach((el, index) => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            let imgSrc = '';
            
            if (this.tagName === 'IMG') {
                imgSrc = this.getAttribute('src');
            } else {
                imgSrc = this.getAttribute('data-image') || this.closest('.gallery-item').querySelector('img')?.getAttribute('src');
            }
            
            if (imgSrc) {
                // Collect all images in the gallery
                lightboxImages = [];
                document.querySelectorAll('.gallery-item img').forEach(img => {
                    lightboxImages.push(img.getAttribute('src'));
                });
                
                currentLightboxIndex = lightboxImages.indexOf(imgSrc);
                if (currentLightboxIndex === -1) currentLightboxIndex = 0;
                
                openLightbox(imgSrc);
            }
        });
    });

    function openLightbox(src) {
        if (lightbox && lightboxImage) {
            lightboxImage.src = src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function navigateLightbox(direction) {
        if (!lightboxImages.length) return;
        
        currentLightboxIndex += direction;
        if (currentLightboxIndex < 0) currentLightboxIndex = lightboxImages.length - 1;
        if (currentLightboxIndex >= lightboxImages.length) currentLightboxIndex = 0;
        
        if (lightboxImage) {
            lightboxImage.src = lightboxImages[currentLightboxIndex];
        }
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', function() {
            navigateLightbox(-1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', function() {
            navigateLightbox(1);
        });
    }

    // Close lightbox on background click
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === this) {
                closeLightbox();
            }
        });
    }

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && lightbox && lightbox.classList.contains('active')) {
            navigateLightbox(-1);
        }
        if (e.key === 'ArrowRight' && lightbox && lightbox.classList.contains('active')) {
            navigateLightbox(1);
        }
    });

    // ========================================
    // PRODUCT FILTERS & SEARCH (Shop Page)
    // ========================================
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const productSearch = document.getElementById('productSearch');
    const searchButton = document.getElementById('searchButton');
    const productGrid = document.getElementById('shopProductGrid');

    function filterProducts() {
        if (!productGrid) return;
        
        const category = categoryFilter ? categoryFilter.value : 'all';
        const priceRange = priceFilter ? priceFilter.value : 'all';
        const searchTerm = productSearch ? productSearch.value.toLowerCase().trim() : '';
        const sortBy = sortFilter ? sortFilter.value : 'popular';
        
        const products = productGrid.querySelectorAll('.product-card');
        let visibleProducts = [];
        
        products.forEach(product => {
            let show = true;
            
            // Category filter
            if (category !== 'all') {
                const productCategory = product.getAttribute('data-category');
                if (productCategory !== category) show = false;
            }
            
            // Price filter
            if (show && priceRange !== 'all') {
                const price = parseFloat(product.getAttribute('data-price'));
                const [min, max] = priceRange.split('-').map(p => parseFloat(p));
                
                if (priceRange.endsWith('+')) {
                    const minPrice = parseFloat(priceRange.replace('+', ''));
                    if (price < minPrice) show = false;
                } else if (max) {
                    if (price < min || price > max) show = false;
                }
            }
            
            // Search filter
            if (show && searchTerm) {
                const name = product.querySelector('.product-name')?.textContent.toLowerCase() || '';
                const categoryText = product.querySelector('.product-category')?.textContent.toLowerCase() || '';
                if (!name.includes(searchTerm) && !categoryText.includes(searchTerm)) {
                    show = false;
                }
            }
            
            if (show) {
                visibleProducts.push(product);
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
        
        // Sort products
        if (sortBy !== 'popular') {
            const sortedProducts = Array.from(visibleProducts);
            
            switch(sortBy) {
                case 'newest':
                    // Assuming data attribute for date or order
                    break;
                case 'price-low':
                    sortedProducts.sort((a, b) => {
                        const priceA = parseFloat(a.getAttribute('data-price')) || 0;
                        const priceB = parseFloat(b.getAttribute('data-price')) || 0;
                        return priceA - priceB;
                    });
                    break;
                case 'price-high':
                    sortedProducts.sort((a, b) => {
                        const priceA = parseFloat(a.getAttribute('data-price')) || 0;
                        const priceB = parseFloat(b.getAttribute('data-price')) || 0;
                        return priceB - priceA;
                    });
                    break;
                case 'rating':
                    sortedProducts.sort((a, b) => {
                        const ratingA = parseFloat(a.getAttribute('data-rating')) || 0;
                        const ratingB = parseFloat(b.getAttribute('data-rating')) || 0;
                        return ratingB - ratingA;
                    });
                    break;
                default:
                    break;
            }
            
            // Reorder DOM elements
            sortedProducts.forEach(product => {
                productGrid.appendChild(product);
            });
        }
    }

    // Event listeners for filters
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (priceFilter) priceFilter.addEventListener('change', filterProducts);
    if (sortFilter) sortFilter.addEventListener('change', filterProducts);
    
    if (productSearch) {
        productSearch.addEventListener('input', function() {
            clearTimeout(this._searchTimeout);
            this._searchTimeout = setTimeout(filterProducts, 300);
        });
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', filterProducts);
    }

    // ========================================
    // ADD TO CART FUNCTIONALITY
    // ========================================
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            cartCount++;
            
            // Update cart badge
            const cartBadges = document.querySelectorAll('.header-icons .badge');
            cartBadges.forEach(badge => {
                badge.textContent = cartCount;
            });
            
            // Button feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = '#27ae60';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    });

    // ========================================
    // WISHLIST FUNCTIONALITY
    // ========================================
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');

    wishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            
            if (icon.classList.contains('fas')) {
                icon.style.color = '#e74c3c';
                // Update wishlist badge
                const wishlistBadges = document.querySelectorAll('.header-icons .badge');
                // This would normally increment a wishlist count
            } else {
                icon.style.color = '';
            }
        });
    });

    // ========================================
    // CONTACT FORM VALIDATION
    // ========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('contactName');
            const nameError = document.getElementById('contactNameError');
            if (name && name.value.trim().length < 2) {
                name.parentElement.classList.add('error');
                if (nameError) nameError.style.display = 'block';
                isValid = false;
            } else if (name) {
                name.parentElement.classList.remove('error');
                if (nameError) nameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('contactEmail');
            const emailError = document.getElementById('contactEmailError');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailPattern.test(email.value)) {
                email.parentElement.classList.add('error');
                if (emailError) emailError.style.display = 'block';
                isValid = false;
            } else if (email) {
                email.parentElement.classList.remove('error');
                if (emailError) emailError.style.display = 'none';
            }
            
            // Validate subject
            const subject = document.getElementById('contactSubject');
            const subjectError = document.getElementById('contactSubjectError');
            if (subject && !subject.value) {
                subject.parentElement.classList.add('error');
                if (subjectError) subjectError.style.display = 'block';
                isValid = false;
            } else if (subject) {
                subject.parentElement.classList.remove('error');
                if (subjectError) subjectError.style.display = 'none';
            }
            
            // Validate message
            const message = document.getElementById('contactMessage');
            const messageError = document.getElementById('contactMessageError');
            if (message && message.value.trim().length < 10) {
                message.parentElement.classList.add('error');
                if (messageError) messageError.style.display = 'block';
                isValid = false;
            } else if (message) {
                message.parentElement.classList.remove('error');
                if (messageError) messageError.style.display = 'none';
            }
            
            if (isValid) {
                // Show success message
                const success = document.getElementById('contactSuccess');
                if (success) {
                    success.classList.add('show');
                    contactForm.reset();
                    
                    // Remove error states
                    contactForm.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('error');
                    });
                    
                    // Hide success after 5 seconds
                    setTimeout(() => {
                        success.classList.remove('show');
                    }, 5000);
                }
            }
        });
    }

    // ========================================
    // BOOKING FORM VALIDATION
    // ========================================
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('bookingName');
            const nameError = document.getElementById('nameError');
            if (name && name.value.trim().length < 2) {
                name.parentElement.classList.add('error');
                if (nameError) nameError.style.display = 'block';
                isValid = false;
            } else if (name) {
                name.parentElement.classList.remove('error');
                if (nameError) nameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('bookingEmail');
            const emailError = document.getElementById('emailError');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailPattern.test(email.value)) {
                email.parentElement.classList.add('error');
                if (emailError) emailError.style.display = 'block';
                isValid = false;
            } else if (email) {
                email.parentElement.classList.remove('error');
                if (emailError) emailError.style.display = 'none';
            }
            
            // Validate phone
            const phone = document.getElementById('bookingPhone');
            const phoneError = document.getElementById('phoneError');
            if (phone && phone.value.trim().length < 8) {
                phone.parentElement.classList.add('error');
                if (phoneError) phoneError.style.display = 'block';
                isValid = false;
            } else if (phone) {
                phone.parentElement.classList.remove('error');
                if (phoneError) phoneError.style.display = 'none';
            }
            
            // Validate service
            const service = document.getElementById('bookingService');
            const serviceError = document.getElementById('serviceError');
            if (service && !service.value) {
                service.parentElement.classList.add('error');
                if (serviceError) serviceError.style.display = 'block';
                isValid = false;
            } else if (service) {
                service.parentElement.classList.remove('error');
                if (serviceError) serviceError.style.display = 'none';
            }
            
            // Validate date
            const date = document.getElementById('bookingDate');
            const dateError = document.getElementById('dateError');
            if (date && !date.value) {
                date.parentElement.classList.add('error');
                if (dateError) dateError.style.display = 'block';
                isValid = false;
            } else if (date) {
                date.parentElement.classList.remove('error');
                if (dateError) dateError.style.display = 'none';
            }
            
            // Validate time
            const time = document.getElementById('bookingTime');
            const timeError = document.getElementById('timeError');
            if (time && !time.value) {
                time.parentElement.classList.add('error');
                if (timeError) timeError.style.display = 'block';
                isValid = false;
            } else if (time) {
                time.parentElement.classList.remove('error');
                if (timeError) timeError.style.display = 'none';
            }
            
            if (isValid) {
                // Show success message
                const success = document.getElementById('bookingSuccess');
                if (success) {
                    success.classList.add('show');
                    bookingForm.reset();
                    
                    // Remove error states
                    bookingForm.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('error');
                    });
                    
                    // Hide success after 5 seconds
                    setTimeout(() => {
                        success.classList.remove('show');
                    }, 5000);
                }
            }
        });
    }

    // ========================================
    // NEWSLETTER FORM VALIDATION
    // ========================================
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailInput && emailPattern.test(emailInput.value)) {
                // Success
                const originalText = this.querySelector('.btn').innerHTML;
                const button = this.querySelector('.btn');
                button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                button.style.background = '#27ae60';
                emailInput.value = '';
                
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.background = '';
                }, 3000);
            } else if (emailInput) {
                emailInput.style.borderColor = '#e74c3c';
                emailInput.placeholder = 'Please enter a valid email address';
                setTimeout(() => {
                    emailInput.style.borderColor = '';
                    emailInput.placeholder = 'Enter your email address';
                }, 3000);
            }
        });
    }

    // ========================================
    // PRICING TOGGLE (Monthly/Yearly)
    // ========================================
    const pricingToggle = document.getElementById('pricingToggle');
    
    if (pricingToggle) {
        pricingToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            const isYearly = this.classList.contains('active');
            
            document.querySelectorAll('.pricing-price .amount').forEach(amount => {
                const monthly = parseFloat(amount.getAttribute('data-monthly'));
                const yearly = parseFloat(amount.getAttribute('data-yearly'));
                const period = amount.parentElement.querySelector('.period');
                
                if (isYearly) {
                    amount.textContent = yearly;
                    if (period) period.textContent = '/ year';
                } else {
                    amount.textContent = monthly;
                    if (period) period.textContent = '/ month';
                }
            });
        });
    }

    // ========================================
    // FAQ ACCORDION (from faq.html)
    // ========================================
    window.toggleFAQ = function(element) {
        const faqItem = element.parentElement;
        const faqAnswer = faqItem.querySelector('.faq-answer');
        const icon = element.querySelector('.faq-icon i');
        
        // Close all other items
        const allItems = document.querySelectorAll('.faq-item');
        allItems.forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                const answer = item.querySelector('.faq-answer');
                const itemIcon = item.querySelector('.faq-icon i');
                if (answer) answer.style.display = 'none';
                if (itemIcon) itemIcon.className = 'fas fa-plus';
            }
        });

        // Toggle current item
        faqItem.classList.toggle('active');
        if (faqItem.classList.contains('active')) {
            faqAnswer.style.display = 'block';
            icon.className = 'fas fa-minus';
        } else {
            faqAnswer.style.display = 'none';
            icon.className = 'fas fa-plus';
        }
    };

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    function revealElements() {
        const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        const windowHeight = window.innerHeight;
        const revealPoint = 100;
        
        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < windowHeight - revealPoint) {
                element.classList.add('visible');
            }
        });
    }

    // Add reveal classes to elements
    document.querySelectorAll('.section-header, .collection-card, .product-card, .feature-card, .service-card, .stat-item, .testimonial-card, .blog-card, .pricing-card, .team-member, .achievement-item, .love-card, .price-item').forEach((el, index) => {
        if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
            if (index % 3 === 0) el.classList.add('reveal');
            else if (index % 3 === 1) el.classList.add('reveal-left');
            else el.classList.add('reveal-right');
        }
    });

    // Check on scroll and load
    window.addEventListener('scroll', revealElements);
    setTimeout(revealElements, 500);

    // ========================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 72;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // LOAD MORE PRODUCTS (Shop Page)
    // ========================================
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        let hiddenProducts = [];
        let currentIndex = 0;
        const productsPerLoad = 8;
        
        // Initialize - hide products after first 8
        const allProducts = document.querySelectorAll('#shopProductGrid .product-card');
        if (allProducts.length > productsPerLoad) {
            allProducts.forEach((product, index) => {
                if (index >= productsPerLoad) {
                    product.style.display = 'none';
                    hiddenProducts.push(product);
                }
            });
        }
        
        loadMoreBtn.addEventListener('click', function() {
            const toShow = hiddenProducts.slice(currentIndex, currentIndex + productsPerLoad);
            toShow.forEach(product => {
                product.style.display = 'block';
                product.classList.add('reveal');
                setTimeout(() => {
                    product.classList.add('visible');
                }, 100);
            });
            
            currentIndex += productsPerLoad;
            
            if (currentIndex >= hiddenProducts.length) {
                this.style.display = 'none';
            }
        });
    }

    // ========================================
    // LOAD MORE BLOG POSTS
    // ========================================
    const loadMoreBlog = document.getElementById('loadMoreBlog');
    
    if (loadMoreBlog) {
        let blogHidden = [];
        let blogIndex = 0;
        const blogPerLoad = 6;
        
        const allBlogs = document.querySelectorAll('.blog-card');
        if (allBlogs.length > blogPerLoad) {
            allBlogs.forEach((blog, index) => {
                if (index >= blogPerLoad) {
                    blog.style.display = 'none';
                    blogHidden.push(blog);
                }
            });
        }
        
        loadMoreBlog.addEventListener('click', function() {
            const toShow = blogHidden.slice(blogIndex, blogIndex + blogPerLoad);
            toShow.forEach(blog => {
                blog.style.display = 'block';
                blog.classList.add('reveal');
                setTimeout(() => {
                    blog.classList.add('visible');
                }, 100);
            });
            
            blogIndex += blogPerLoad;
            
            if (blogIndex >= blogHidden.length) {
                this.style.display = 'none';
            }
        });
    }

    // ========================================
    // ACTIVE NAVIGATION HIGHLIGHT
    // ========================================
    function highlightNav() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href) {
                // Remove leading ./ if present
                const cleanHref = href.replace('./', '');
                const cleanPath = currentPath.replace(/^.*[\\\/]/, '');
                
                if (cleanPath === cleanHref || (cleanHref === 'index.html' && cleanPath === '')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
    
    highlightNav();

    // ========================================
    // DARK MODE TOGGLE (Optional)
    // ========================================
    // Uncomment to add dark mode toggle
    /*
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        });
    }
    */

    // ========================================
    // CONSOLE LOG FOR DEVELOPER
    // ========================================
    console.log('%c Najbeida Styles %c v2.0 %c', 
        'background:#1a1a1a;color:#d4a373;padding:8px 10px;border-radius:4px 0 0 4px;font-size:14px;font-weight:bold;',
        'background:#d4a373;color:#1a1a1a;padding:8px 10px;border-radius:0 4px 4px 0;font-size:14px;font-weight:bold;',
        'background:transparent;'
    );
    console.log('✨ Welcome to Najbeida Styles - Luxury Fashion');
    console.log('📧 For inquiries: hello@najbeidastyles.com');
    console.log('📱 +234 800 555 0199');

    console.log('✅ All JavaScript functionality loaded successfully!');

}); // End DOMContentLoaded

// ========================================
// END OF JAVASCRIPT FILE
// ========================================