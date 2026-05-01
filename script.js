/* ============================================
   MujtabaPhullarawan9 - Main JavaScript
   Complete Functionality
   CHANGED: Updated product image paths for
   quickView modal and addToCart functions
   ============================================ */

// ---- Wait for DOM Content Loaded ----
document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initTheme();
    initNavbar();
    initSlider();
    initScrollAnimations();
    initFAQ();
    updateCartCount();
});

/* ============================================
   PRELOADER
   ============================================ */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2200);
    });

    setTimeout(function () {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 4000);

    document.body.style.overflow = 'hidden';
}

/* ============================================
   THEME TOGGLE (Dark/Light)
   ============================================ */
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    const savedTheme = localStorage.getItem('mp9-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('mp9-theme', next);
            updateThemeIcon(next);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-moon';
        } else {
            themeIcon.className = 'fas fa-sun';
        }
    }
}

/* ============================================
   NAVBAR
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;

        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        if (backToTop) {
            if (scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        highlightActiveLink();
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    document.addEventListener('click', function (e) {
        if (navMenu && hamburger &&
            !navMenu.contains(e.target) &&
            !hamburger.contains(e.target) &&
            navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function highlightActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

/* ============================================
   HERO SLIDER
   ============================================ */
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    if (slides.length === 0) return;

    let currentIndex = 0;
    let isAnimating = false;
    let autoSlideInterval;
    const totalSlides = slides.length;

    function goToSlide(newIndex, direction) {
        if (isAnimating || newIndex === currentIndex) return;
        isAnimating = true;

        const currentSlide = slides[currentIndex];
        const nextSlide = slides[newIndex];

        const enterClass = direction === 'next' ? 'slide-enter-right' : 'slide-enter-left';
        const exitClass = direction === 'next' ? 'slide-exit-left' : 'slide-exit-right';

        slides.forEach(function (s) {
            s.classList.remove('slide-enter-right', 'slide-enter-left', 'slide-exit-left', 'slide-exit-right');
        });

        currentSlide.classList.remove('active');
        currentSlide.classList.add(exitClass);
        currentSlide.style.opacity = '1';
        currentSlide.style.visibility = 'visible';

        nextSlide.classList.add(enterClass);
        nextSlide.style.opacity = '1';
        nextSlide.style.visibility = 'visible';

        dots.forEach(function (d) { d.classList.remove('active'); });
        dots[newIndex].classList.add('active');

        setTimeout(function () {
            currentSlide.classList.remove(exitClass);
            currentSlide.style.opacity = '0';
            currentSlide.style.visibility = 'hidden';

            nextSlide.classList.remove(enterClass);
            nextSlide.classList.add('active');

            currentIndex = newIndex;
            isAnimating = false;
        }, 800);
    }

    function nextSlide() {
        const next = (currentIndex + 1) % totalSlides;
        goToSlide(next, 'next');
    }

    function prevSlide() {
        const prev = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(prev, 'prev');
    }

    if (nextBtn) nextBtn.addEventListener('click', function () {
        nextSlide();
        resetAutoSlide();
    });

    if (prevBtn) prevBtn.addEventListener('click', function () {
        prevSlide();
        resetAutoSlide();
    });

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            const target = parseInt(this.getAttribute('data-slide'));
            const direction = target > currentIndex ? 'next' : 'prev';
            goToSlide(target, direction);
            resetAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();

    let touchStartX = 0;
    let touchEndX = 0;
    const sliderContainer = document.getElementById('sliderContainer');

    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoSlide();
        }
    }
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(function () {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(function (el) {
        observer.observe(el);
    });
}

/* ============================================
   FAQ ACCORDION
   ============================================ */
function initFAQ() {
    // FAQ is handled via onclick in HTML
}

function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(function (item) {
        item.classList.remove('active');
    });

    if (!isActive) {
        faqItem.classList.add('active');
    }
}

/* ============================================
   CART SYSTEM (localStorage)
   ============================================ */

function getCart() {
    try {
        return JSON.parse(localStorage.getItem('mp9-cart')) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('mp9-cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    const cartCountElements = document.querySelectorAll('#cartCount, .cart-count-display');

    cartCountElements.forEach(function (el) {
        el.textContent = totalItems;
        if (totalItems > 0) {
            el.classList.add('bump');
            setTimeout(function () { el.classList.remove('bump'); }, 400);
        }
    });
}

function addToCart(id, name, price, image) {
    let cart = getCart();
    const existingItem = cart.find(function (item) { return item.id === id; });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();

    showToast('success', 'Added to Cart!', name + ' has been added to your cart.');

    setTimeout(function () {
        window.location.href = 'cart.html';
    }, 1500);
}

/* ============================================
   TOAST NOTIFICATIONS
   ============================================ */
function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast ' + type;

    const iconClass = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';

    toast.innerHTML =
        '<div class="toast-icon"><i class="' + iconClass + '"></i></div>' +
        '<div class="toast-message"><strong>' + title + '</strong><span>' + message + '</span></div>' +
        '<button class="toast-close" onclick="removeToast(this)"><i class="fas fa-times"></i></button>';

    container.appendChild(toast);

    setTimeout(function () {
        if (toast.parentElement) {
            toast.classList.add('removing');
            setTimeout(function () {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 400);
        }
    }, 3000);
}

function removeToast(btn) {
    const toast = btn.closest('.toast');
    if (toast) {
        toast.classList.add('removing');
        setTimeout(function () {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 400);
    }
}

/* ============================================
   QUICK VIEW MODAL
   CHANGED: Updated all image paths to match
   the actual product image filenames
   ============================================ */
function quickView(productId) {
    const modal = document.getElementById('quickViewModal');
    const modalBody = document.getElementById('modalBody');
    if (!modal || !modalBody) return;

    var products = {
        suroor: {
            name: 'Suroor',
            category: 'Premium Perfume',
            description: 'An intoxicating blend of mystery and elegance. Suroor features deep oriental notes with hints of oud, amber, and exotic spices that create an unforgettable impression.',
            price: 5999,
            originalPrice: 8500,
            image: './images/Product Suroor.jpeg'
        },
        aurum: {
            name: 'Aurum',
            category: 'For Men',
            description: 'Bold sophistication crafted for the modern man. Aurum combines warm woody notes with fresh citrus top notes and a luxurious base of musk and sandalwood.',
            price: 6499,
            originalPrice: 9000,
            image: './images/Product Aurum.jpeg'
        },
        seerat: {
            name: 'Seerat',
            category: 'For Women',
            description: 'Graceful femininity captured in every precious drop. Seerat blends delicate floral notes with vanilla, jasmine, and a touch of rose for an enchanting feminine scent.',
            price: 5499,
            originalPrice: 8000,
            image: './images/Seceert product.jpeg'
        }
    };

    var product = products[productId];
    if (!product) return;

    modalBody.innerHTML =
        '<div class="modal-image">' +
            '<img src="' + product.image + '" alt="' + product.name + '">' +
        '</div>' +
        '<div class="modal-info">' +
            '<p class="product-category">' + product.category + '</p>' +
            '<h2>' + product.name + '</h2>' +
            '<div class="product-rating" style="margin-bottom:15px">' +
                '<i class="fas fa-star" style="color:var(--gold)"></i>' +
                '<i class="fas fa-star" style="color:var(--gold)"></i>' +
                '<i class="fas fa-star" style="color:var(--gold)"></i>' +
                '<i class="fas fa-star" style="color:var(--gold)"></i>' +
                '<i class="fas fa-star" style="color:var(--gold)"></i>' +
            '</div>' +
            '<p class="modal-description">' + product.description + '</p>' +
            '<div class="modal-price">' +
                '<span class="original-price" style="text-decoration:line-through;color:var(--text-muted)">PKR ' + product.originalPrice.toLocaleString() + '</span>' +
                '<span class="discount-price" style="font-size:1.5rem;font-weight:700;color:var(--primary);font-family:var(--font-heading)">PKR ' + product.price.toLocaleString() + '</span>' +
            '</div>' +
            '<button class="add-to-cart-btn" onclick="addToCart(\'' + productId + '\', \'' + product.name + '\', ' + product.price + ', \'' + product.image + '\')" style="max-width:250px">' +
                '<i class="fas fa-shopping-cart"></i>' +
                '<span>Add to Cart</span>' +
            '</button>' +
        '</div>';

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('click', function (e) {
    if (e.target.id === 'quickViewModal') {
        closeModal();
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

/* ============================================
   CONTACT FORM HANDLING
   ============================================ */
function handleContactSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');
    let isValid = true;

    document.querySelectorAll('.form-error').forEach(function (el) { el.textContent = ''; });

    if (!name.value.trim() || name.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Please enter a valid name (min 2 characters)';
        isValid = false;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
        isValid = false;
    }

    if (isValid) {
        showToast('success', 'Message Sent!', 'Thank you! We will get back to you soon.');
        document.getElementById('contactForm').reset();
    } else {
        showToast('error', 'Validation Error', 'Please fix the errors in the form.');
    }
}

/* ============================================
   NEWSLETTER HANDLING
   ============================================ */
function handleNewsletter(event) {
    event.preventDefault();
    const input = event.target.querySelector('input');
    if (input && input.value.trim()) {
        showToast('success', 'Subscribed!', 'You have been added to our mailing list.');
        input.value = '';
    }
}