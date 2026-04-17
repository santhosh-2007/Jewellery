/* ============================================
   ANTIGRAVITY — Interactive JavaScript
   Particles, Cursor Trail, Cart, Animations
   ============================================ */

// ─── Product Data ───
const PRODUCTS = [
    { id: 1, name: 'Celestial Solitaire', category: 'Diamond Ring', price: 12500, image: 'images/diamond-ring.png', desc: 'A breathtaking 2.5-carat diamond solitaire set in 18K gold, featuring our signature floating tension setting that creates an illusion of anti-gravity.' },
    { id: 2, name: 'Nebula Pendant', category: 'Gold Necklace', price: 8900, image: 'images/gold-necklace.png', desc: 'Inspired by the birth of stars, this pendant features a 3.2-carat VVS1 diamond floating within a handcrafted 24K gold setting.' },
    { id: 3, name: 'Aurora Drops', category: 'Gold Earrings', price: 6750, image: 'images/gold-earrings.png', desc: 'Pavé-set diamonds cascade like drops of golden light in these stunning earrings, each weighing a featherlight 4.2 grams.' },
    { id: 4, name: 'Orbit Bracelet', category: 'Gold Bracelet', price: 9200, image: 'images/gold-bracelet.png', desc: 'A continuous orbit of diamonds set in 18K gold, this bracelet wraps the wrist in celestial elegance with over 80 individual stones.' },
    { id: 5, name: 'Sovereign Tiara', category: 'Diamond Crown', price: 24000, image: 'images/diamond-tiara.png', desc: 'The pinnacle of our collection — a regal tiara adorned with 156 hand-selected diamonds totaling 12 carats of pure brilliance.' },
    { id: 6, name: 'Void Cufflinks', category: 'Diamond Cufflinks', price: 5400, image: 'images/diamond-cufflinks.png', desc: 'Minimalist luxury meets maximum impact. Each cufflink features a single brilliant-cut diamond in a blackened platinum setting.' },
];

// ─── Cart State ───
let cart = [];

// ─── DOM Ready ───
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCursorTrail();
    initNavigation();
    initScrollAnimations();
    initFilters();
    initCart();
    initQuickView();
    initContactForm();
    initCounters();
    init360Viewer();
    initParallax();
});

// ═══════════════════════════════════════════
// PARTICLES BACKGROUND
// ═══════════════════════════════════════════
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = -(Math.random() * 0.3 + 0.1);
            this.speedX = (Math.random() - 0.5) * 0.2;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.pulse = Math.random() * Math.PI * 2;
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.pulse += this.pulseSpeed;
            if (this.y < -10) {
                this.y = h + 10;
                this.x = Math.random() * w;
            }
        }
        draw() {
            const a = this.opacity * (0.5 + 0.5 * Math.sin(this.pulse));
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(201, 169, 110, ${a})`;
            ctx.fill();
        }
    }

    const count = Math.min(80, Math.floor(w * h / 15000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// ═══════════════════════════════════════════
// CURSOR TRAIL
// ═══════════════════════════════════════════
function initCursorTrail() {
    if (window.innerWidth < 768) return;

    const canvas = document.getElementById('cursor-canvas');
    const ctx = canvas.getContext('2d');
    let w, h;
    let mouse = { x: 0, y: 0 };
    let trail = [];

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        trail.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (trail.length > 30) trail.shift();
    });

    function animate() {
        ctx.clearRect(0, 0, w, h);

        // Main cursor dot
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(201, 169, 110, 0.9)';
        ctx.fill();

        // Outer ring
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(201, 169, 110, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Trail
        for (let i = trail.length - 1; i >= 0; i--) {
            trail[i].life -= 0.04;
            if (trail[i].life <= 0) {
                trail.splice(i, 1);
                continue;
            }
            const a = trail[i].life * 0.3;
            const s = trail[i].life * 3;
            ctx.beginPath();
            ctx.arc(trail[i].x, trail[i].y, s, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(201, 169, 110, ${a})`;
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }
    animate();
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Active section tracking
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < top + height);
            }
        });
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ═══════════════════════════════════════════
// SCROLL ANIMATIONS
// ═══════════════════════════════════════════
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
}

// ═══════════════════════════════════════════
// PRODUCT FILTERS
// ═══════════════════════════════════════════
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            productCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    card.offsetHeight; // trigger reflow
                    card.style.animation = 'fadeSlideIn 0.5s var(--transition) forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Add the animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
}

// ═══════════════════════════════════════════
// CART FUNCTIONALITY
// ═══════════════════════════════════════════
function initCart() {
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    // Open/close cart
    cartBtn.addEventListener('click', () => toggleCart(true));
    cartOverlay.addEventListener('click', () => toggleCart(false));
    cartCloseBtn.addEventListener('click', () => toggleCart(false));

    // Add to cart buttons
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.productId);
            const name = btn.dataset.name;
            const price = parseInt(btn.dataset.price);
            const image = btn.dataset.image;

            if (id && name) {
                addToCart({ id, name, price, image });
                btn.classList.add('added');
                setTimeout(() => btn.classList.remove('added'), 1000);
            }
        });
    });
}

function toggleCart(open) {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    cartSidebar.classList.toggle('active', open);
    cartOverlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
}

function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    renderCart();
    showToast(`${item.name} added to cart`);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartFooter = document.getElementById('cart-footer');
    const cartCount = document.getElementById('cart-count');
    const cartTotalPrice = document.getElementById('cart-total-price');

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    cartCount.textContent = totalItems;
    cartCount.classList.toggle('visible', totalItems > 0);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty" id="cart-empty">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                <p>Your cart is empty</p>
                <span>Discover our celestial collection</span>
            </div>`;
        cartFooter.style.display = 'none';
    } else {
        let html = '';
        cart.forEach(item => {
            html += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}${item.qty > 1 ? ` × ${item.qty}` : ''}</div>
                        <div class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>`;
        });
        cartItems.innerHTML = html;
        cartFooter.style.display = 'block';
        cartTotalPrice.textContent = `$${totalPrice.toLocaleString()}`;
    }
}

// ─── Toast Notifications ───
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">✓</span>${message}`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('visible');
    });

    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// ═══════════════════════════════════════════
// QUICK VIEW MODAL
// ═══════════════════════════════════════════
function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const modal = document.getElementById('quick-view-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalAddToCart = document.getElementById('modal-add-to-cart');

    let currentProduct = null;

    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.product);
            currentProduct = PRODUCTS.find(p => p.id === productId);
            if (currentProduct) {
                document.getElementById('modal-product-image').src = currentProduct.image;
                document.getElementById('modal-product-image').alt = currentProduct.name;
                document.getElementById('modal-product-name').textContent = currentProduct.name;
                document.getElementById('modal-product-category').textContent = currentProduct.category;
                document.getElementById('modal-product-desc').textContent = currentProduct.desc;
                document.getElementById('modal-product-price').textContent = `$${currentProduct.price.toLocaleString()}`;
                modal.classList.add('active');
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    modalAddToCart.addEventListener('click', () => {
        if (currentProduct) {
            addToCart(currentProduct);
            closeModal();
        }
    });
}

// ═══════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════
function initContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll be in touch.');
        form.reset();
    });
}

// ═══════════════════════════════════════════
// COUNTER ANIMATION
// ═══════════════════════════════════════════
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    function update() {
        current += step;
        if (current >= target) {
            el.textContent = target;
            return;
        }
        el.textContent = Math.floor(current);
        requestAnimationFrame(update);
    }
    update();
}

// ═══════════════════════════════════════════
// 360° PRODUCT VIEWER
// ═══════════════════════════════════════════
function init360Viewer() {
    const container = document.getElementById('product-360-viewer');
    const image = document.getElementById('featured-image');
    if (!container || !image) return;

    let isDragging = false;
    let startX = 0;
    let currentRotation = 0;

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        container.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const delta = e.clientX - startX;
        currentRotation = delta * 0.5;
        image.style.transform = `rotateY(${currentRotation}deg) scale(${1 + Math.abs(Math.sin(currentRotation * Math.PI / 180)) * 0.05})`;
    });

    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            container.style.cursor = 'grab';
            // Smooth return
            image.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            image.style.transform = 'rotateY(0deg) scale(1)';
            setTimeout(() => {
                image.style.transition = 'transform 0.1s';
            }, 600);
        }
    });

    // Touch support
    container.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
    });

    container.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const delta = e.touches[0].clientX - startX;
        currentRotation = delta * 0.5;
        image.style.transform = `rotateY(${currentRotation}deg) scale(${1 + Math.abs(Math.sin(currentRotation * Math.PI / 180)) * 0.05})`;
    });

    container.addEventListener('touchend', () => {
        isDragging = false;
        image.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        image.style.transform = 'rotateY(0deg) scale(1)';
        setTimeout(() => {
            image.style.transition = 'transform 0.1s';
        }, 600);
    });
}

// ═══════════════════════════════════════════
// PARALLAX EFFECTS
// ═══════════════════════════════════════════
function initParallax() {
    const hero = document.querySelector('.hero-visual');
    if (!hero || window.innerWidth < 768) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const speed = 0.3;
        hero.style.transform = `translateY(${scrollY * speed}px)`;
    });

    // Mouse parallax on hero
    const heroSection = document.getElementById('hero');
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const diamond = document.getElementById('floating-diamond');
        if (diamond) {
            diamond.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
        }
    });
}

// ═══════════════════════════════════════════
// SMOOTH SCROLL (for Safari compatibility)
// ═══════════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
